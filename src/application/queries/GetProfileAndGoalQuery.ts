import { Profile } from '@application/entities/Profile';
import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { QueryCommand } from '@aws-sdk/lib-dynamodb';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';
import { AccountItem } from '@infra/database/dynamodb/items/AccountItem';
import { GoalItem } from '@infra/database/dynamodb/items/GoalItem';
import { ProfileItem } from '@infra/database/dynamodb/items/ProfileItem';
import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';

@Injectable()
export class GetProfileAndGoalQuery {
  constructor(private readonly appConfig: AppConfig) {}

  async execute({
    accountId,
  }: GetProfileAndGoalQuery.Input): Promise<GetProfileAndGoalQuery.Output> {
    const command = new QueryCommand({
      TableName: this.appConfig.database.dynamoDb.mainTableName,
      KeyConditionExpression: '#PK = :PK AND begins_with(#SK, :SK)',
      ExpressionAttributeNames: {
        '#PK': 'PK',
        '#SK': 'SK',
        '#name': 'name',
        '#gender': 'gender',
        '#birthDate': 'birthDate',
        '#height': 'height',
        '#weight': 'weight',
        '#calories': 'calories',
        '#carbohydrates': 'carbohydrates',
        '#fats': 'fats',
        '#proteins': 'proteins',
        '#type': 'type',
      },
      ExpressionAttributeValues: {
        ':PK': AccountItem.getPK(accountId),
        ':SK': `${AccountItem.getSK(accountId)}#`,
      },
      Limit: 2,
      ProjectionExpression:
        '#PK, #SK, #name, #gender, #birthDate, #height, #weight, #calories, #carbohydrates, #fats, #proteins, #type',
    });

    const { Items = [] } = await dynamoDbClient.send(command);

    const profile = Items.find(
      (item): item is ProfileItem.ItemType => item.type === ProfileItem.type,
    );
    const goal = Items.find(
      (item): item is GoalItem.ItemType => item.type === GoalItem.type,
    );

    console.log(JSON.stringify(Items, null, 2));
    if (!profile || !goal) {
      throw new ResourceNotFound('Profile not found.');
    }

    return {
      profile: {
        name: profile.name,
        birthDate: profile.birthDate,
        gender: profile.gender,
        height: profile.height,
        weight: profile.weight,
      },
      goal: {
        calories: goal.calories,
        carbohydrates: goal.carbohydrates,
        fats: goal.fats,
        proteins: goal.proteins,
      },
    };
  }
}

export namespace GetProfileAndGoalQuery {
  export type Input = {
    accountId: string;
  };

  export type Output = {
    profile: ProfileItemType;
    goal: GoalItemType;
  };

  export type ProfileItemType = {
    name: string;
    gender: Profile.Gender;
    birthDate: string;
    height: number;
    weight: number;
  };

  export type GoalItemType = {
    calories: number;
    carbohydrates: number;
    fats: number;
    proteins: number;
  };
}
