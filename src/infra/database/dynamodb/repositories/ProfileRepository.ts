import { Profile } from '@application/entities/Profile';
import { PutCommand, PutCommandInput } from '@aws-sdk/lib-dynamodb';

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
}
