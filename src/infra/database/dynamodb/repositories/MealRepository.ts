import { Meal } from '@application/entities/Meal';
import { PutCommand, PutCommandInput, GetCommand } from '@aws-sdk/lib-dynamodb';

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

  async findByIdAndAccount({
    mealId,
    accountId,
  }: MealRepository.FindByIdAndAccount['Input']): Promise<Meal | null> {
    const command = new GetCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      Key: {
        PK: MealItem.getPK({ accountId, mealId }),
        SK: MealItem.getSK(mealId),
      },
    });

    const { Item: mealItem } = await dynamoDbClient.send(command);

    if (!mealItem) {
      return null;
    }

    return MealItem.toEntity(mealItem as MealItem.ItemType);
  }
}

export namespace MealRepository {
  export interface FindByIdAndAccount {
    Input: {
      accountId: string;
      mealId: string;
    };
  }
}
