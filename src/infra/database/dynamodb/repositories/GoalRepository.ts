import { Goal } from '@application/entities/Goal';
import {
  GetCommand,
  PutCommand,
  PutCommandInput,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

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

  async findById(accountId: string): Promise<Goal | null> {
    const command = new GetCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      Key: {
        PK: GoalItem.getPK(accountId),
        SK: GoalItem.getSK(accountId),
      },
    });

    const { Item } = await dynamoDbClient.send(command);
    const goalItem = Item as GoalItem.ItemType | undefined;

    if (!goalItem) {
      return null;
    }

    return GoalItem.toEntity(goalItem);
  }

  async save(goal: Goal): Promise<void> {
    const goalItem = GoalItem.fromEntity(goal).toItem();

    const command = new UpdateCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      Key: {
        PK: GoalItem.getPK(goalItem.accountId),
        SK: GoalItem.getSK(goalItem.accountId),
      },
      ReturnValues: 'NONE',
      UpdateExpression:
        'SET #calories = :calories, #carbohydrates = :carbohydrates, #fats = :fats, #proteins = :proteins',
      ExpressionAttributeNames: {
        '#calories': 'calories',
        '#carbohydrates': 'carbohydrates',
        '#fats': 'fats',
        '#proteins': 'proteins',
      },
      ExpressionAttributeValues: {
        ':calories': goalItem.calories,
        ':carbohydrates': goalItem.carbohydrates,
        ':fats': goalItem.fats,
        ':proteins': goalItem.proteins,
      },
    });

    await dynamoDbClient.send(command);
  }
}
