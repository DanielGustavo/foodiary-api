import { SendMessageCommand } from '@aws-sdk/client-sqs';
import { sqsClient } from '@infra/clients/sqsClient';
import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';

@Injectable()
export class MealsQueueGateway {
  constructor(private readonly config: AppConfig) {}

  async publish({ accountId, mealId }: MealsQueueGateway.Publish['Input']) {
    const command = new SendMessageCommand({
      QueueUrl: this.config.queues.sqs.mealsQueueUrl,
      MessageBody: JSON.stringify({ accountId, mealId }),
    });

    await sqsClient.send(command);
  }
}

export namespace MealsQueueGateway {
  export type Publish = {
    Input: {
      accountId: string;
      mealId: string;
    };
  };
}
