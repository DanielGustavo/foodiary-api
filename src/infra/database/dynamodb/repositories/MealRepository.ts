import { Meal } from '@application/entities/Meal';
import {
  PutCommand,
  PutCommandInput,
  GetCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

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

  async save(meal: Meal): Promise<void> {
    const mealItem = MealItem.fromEntity(meal).toItem();

    const command = new UpdateCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      Key: {
        PK: mealItem.PK,
        SK: mealItem.SK,
      },
      ReturnValues: 'NONE',
      UpdateExpression:
        'SET #status = :status, #name = :name, #icon = :icon, #foods = :foods, #attempts = :attempts',
      ExpressionAttributeNames: {
        '#status': 'status',
        '#name': 'name',
        '#icon': 'icon',
        '#foods': 'foods',
        '#attempts': 'attempts',
      },
      ExpressionAttributeValues: {
        ':status': mealItem.status,
        ':name': mealItem.name,
        ':icon': mealItem.icon,
        ':foods': mealItem.foods,
        ':attempts': mealItem.attempts,
      },
    });

    await dynamoDbClient.send(command);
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
