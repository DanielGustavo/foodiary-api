import { Profile } from '@application/entities/Profile';
import {
  GetCommand,
  PutCommand,
  PutCommandInput,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';

import { Injectable } from '@kernel/decorators/Injectable';

import { AppConfig } from '@shared/config/AppConfig';
import { ProfileItem } from '../items/ProfileItem';
import { dynamoDbClient } from '@infra/clients/dynamoDbClient';

@Injectable()
export class ProfileRepository {
  constructor(private readonly config: AppConfig) {}

  createPutCommandInput(profile: Profile): PutCommandInput {
    const profileItem = ProfileItem.fromEntity(profile);

    return {
      TableName: this.config.database.dynamoDb.mainTableName,
      Item: profileItem.toItem(),
    };
  }

  async create(profile: Profile): Promise<void> {
    await dynamoDbClient.send(
      new PutCommand(this.createPutCommandInput(profile)),
    );
  }

  async findById(accountId: string): Promise<Profile | null> {
    const command = new GetCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      Key: {
        PK: ProfileItem.getPK(accountId),
        SK: ProfileItem.getSK(accountId),
      },
    });

    const { Item } = await dynamoDbClient.send(command);
    const item = Item as ProfileItem.ItemType | undefined;

    if (!item) {
      return null;
    }

    return ProfileItem.toEntity(item);
  }

  async save(profile: Profile): Promise<void> {
    const profileItem = ProfileItem.fromEntity(profile).toItem();

    const command = new UpdateCommand({
      TableName: this.config.database.dynamoDb.mainTableName,
      ReturnValues: 'NONE',
      Key: {
        PK: profileItem.PK,
        SK: profileItem.SK,
      },
      UpdateExpression:
        'SET #name = :name, #gender = :gender, #birthDate = :birthDate, #height = :height, #weight = :weight',
      ExpressionAttributeNames: {
        '#name': 'name',
        '#gender': 'gender',
        '#birthDate': 'birthDate',
        '#height': 'height',
        '#weight': 'weight',
      },
      ExpressionAttributeValues: {
        ':name': profileItem.name,
        ':gender': profileItem.gender,
        ':birthDate': profileItem.birthDate,
        ':height': profileItem.height,
        ':weight': profileItem.weight,
      },
    });

    await dynamoDbClient.send(command);
  }
}
