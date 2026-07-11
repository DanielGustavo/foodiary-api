import { TransactWriteItem } from '@aws-sdk/client-dynamodb';
import { PutCommandInput, TransactWriteCommand } from '@aws-sdk/lib-dynamodb';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';

export abstract class UnitOfWork {
  private transactItems: TransactWriteItem[] = [];

  protected addPut(putInput: PutCommandInput) {
    this.transactItems.push({ Put: putInput });
  }

  protected async commit() {
    const command = new TransactWriteCommand({
      TransactItems: this.transactItems,
    });

    await dynamoDbClient.send(command);
  }
}
