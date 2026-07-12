import { Meal } from '@application/entities/Meal';
import { QueryCommand } from '@aws-sdk/lib-dynamodb';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';
import { MealItem } from '@infra/database/dynamodb/items/MealItem';
import { MealsBucketGateway } from '@infra/gateways/MealsBucketGateway';
import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';

@Injectable()
export class ListMealsByDayQuery {
  constructor(
    private readonly appConfig: AppConfig,
    private readonly mealsBucketGateway: MealsBucketGateway,
  ) {}

  async execute({
    accountId,
    date,
  }: ListMealsByDayQuery.Input): Promise<ListMealsByDayQuery.Output> {
    const command = new QueryCommand({
      TableName: this.appConfig.database.dynamoDb.mainTableName,
      IndexName: 'GSI1',
      ScanIndexForward: false,
      KeyConditionExpression: '#GSI1PK = :GSI1PK',
      ExpressionAttributeNames: {
        '#GSI1PK': 'GSI1PK',
        '#id': 'id',
        '#name': 'name',
        '#status': 'status',
        '#icon': 'icon',
        '#foods': 'foods',
        '#createdAt': 'createdAt',
        '#inputFileKey': 'inputFileKey',
      },
      ExpressionAttributeValues: {
        ':GSI1PK': MealItem.getGSI1PK({ accountId, date }),
        ':status': Meal.Status.SUCCESS,
      },
      ProjectionExpression:
        '#GSI1PK, #id, #name, #icon, #foods, #createdAt, #inputFileKey',
      FilterExpression: '#status = :status',
    });

    const { Items = [] } = await dynamoDbClient.send(command);
    const items = Items as MealItem.ItemType[];

    const meals: ListMealsByDayQuery.MealItemType[] = items.map((meal) => ({
      foods: meal.foods,
      icon: meal.icon,
      id: meal.id,
      createdAt: new Date(meal.createdAt),
      name: meal.name,
      inputFileUrl: this.mealsBucketGateway.getFileUrl({
        fileKey: meal.inputFileKey,
      }),
    }));

    return { meals };
  }
}

export namespace ListMealsByDayQuery {
  export type Input = {
    accountId: string;
    date: Date;
  };

  export type Output = {
    meals: MealItemType[];
  };

  export type MealItemType = {
    id: string;
    inputFileUrl: string;
    name?: string;
    icon?: string;
    foods?: Meal.Food[];
    createdAt: Date;
  };
}
