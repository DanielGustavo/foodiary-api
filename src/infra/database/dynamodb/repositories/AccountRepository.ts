import { Account } from '@application/entities/Account';
import { PutCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';

import { Injectable } from '@kernel/decorators/Injectable';

import { AppConfig } from '@shared/config/AppConfig';
import { AccountItem } from '../items/AccountItem';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';

@Injectable()
export class AccountRepository {
  constructor(private readonly config: AppConfig) {}

  async findByEmail(email: string): Promise<Account | null> {
    const command = new QueryCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      IndexName: 'GSI1',
      Limit: 1,
      KeyConditionExpression: '#GSI1PK = :GSI1PK AND #GSI1SK = :GSI1SK',
      ExpressionAttributeNames: {
        '#GSI1PK': 'GSI1PK',
        '#GSI1SK': 'GSI1SK',
      },
      ExpressionAttributeValues: {
        ':GSI1PK': AccountItem.getGSI1PK(email),
        ':GSI1SK': AccountItem.getGSI1SK(email),
      },
    });

    const { Items = [] } = await dynamoDbClient.send(command);
    const account = Items[0] as AccountItem.ItemType | undefined;

    if (!account) {
      return null;
    }

    return AccountItem.toEntity(account);
  }

  async create(account: Account): Promise<void> {
    const accountItem = AccountItem.fromEntity(account);

    const command = new PutCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      Item: accountItem.toItem(),
    });

    await dynamoDbClient.send(command);
  }
}
