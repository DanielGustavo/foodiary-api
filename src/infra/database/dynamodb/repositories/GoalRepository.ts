import { Goal } from '@application/entities/Goal';
import { PutCommand, PutCommandInput } from '@aws-sdk/lib-dynamodb';

import { Injectable } from '@kernel/decorators/Injectable';

import { AppConfig } from '@shared/config/AppConfig';
import { GoalItem } from '../items/GoalItem';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';

@Injectable()
export class GoalRepository {
  constructor(private readonly config: AppConfig) {}

  createPutCommandInput(goal: Goal): PutCommandInput {
    const goalItem = GoalItem.fromEntity(goal);

    return {
      TableName: this.config.database.dynamoDb.mainTableName,
      Item: goalItem.toItem(),
    };
  }

  async create(goal: Goal): Promise<void> {
    await dynamoDbClient.send(new PutCommand(this.createPutCommandInput(goal)));
  }
}
