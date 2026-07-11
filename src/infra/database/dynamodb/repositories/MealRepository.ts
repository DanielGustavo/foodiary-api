import { Meal } from '@application/entities/Meal';
import { PutCommand, PutCommandInput } from '@aws-sdk/lib-dynamodb';

import { Injectable } from '@kernel/decorators/Injectable';

import { AppConfig } from '@shared/config/AppConfig';
import { MealItem } from '../items/MealItem';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';

@Injectable()
export class MealRepository {
  constructor(private readonly config: AppConfig) {}

  createPutCommandInput(meal: Meal): PutCommandInput {
    const mealItem = MealItem.fromEntity(meal);

    return {
      TableName: this.config.database.dynamoDb.mainTableName,
      Item: mealItem.toItem(),
    };
  }

  async create(meal: Meal): Promise<void> {
    await dynamoDbClient.send(new PutCommand(this.createPutCommandInput(meal)));
  }
}
