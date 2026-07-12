import { Meal } from '@application/entities/Meal';
import { HeadObjectCommand } from '@aws-sdk/client-s3';
import { createPresignedPost } from '@aws-sdk/s3-presigned-post';
import { s3Client } from '@infra/clients/s3Client';
import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';
import { minutesToSeconds } from '@shared/utils/minutesToSeconds';

@Injectable()
export class MealsBucketGateway {
  constructor(private readonly appConfig: AppConfig) {}

  async createPOST({
    accountId,
    mealId,
    file,
  }: MealsBucketGateway.CreatePOST['Input']): Promise<
    MealsBucketGateway.CreatePOST['Output']
  > {
    const bucket = this.appConfig.storage.s3.mealsBucket;
    const contentType =
      file.inputType === Meal.InputType.AUDIO ? 'audio/m4a' : 'image/jpeg';

    const { fields, url } = await createPresignedPost(s3Client, {
      Bucket: bucket,
      Key: file.key,
      Expires: minutesToSeconds(5),
      Conditions: [
        { bucket },
        ['eq', '$key', file.key],
        ['content-length-range', file.size, file.size],
        ['eq', '$Content-type', contentType],
      ],
      Fields: {
        'x-amz-meta-meal-id': mealId,
        'x-amz-meta-account-id': accountId,
      },
    });

    const uploadSignature = Buffer.from(
      JSON.stringify({
        url,
        fields: { ...fields, 'Content-type': contentType },
      }),
    ).toString('base64');

    return {
      uploadSignature,
    };
  }

  static generateFileKey({
    accountId,
    inputType,
  }: MealsBucketGateway.GenerateFileKey['Input']): MealsBucketGateway.GenerateFileKey['Output'] {
    const extension = inputType === Meal.InputType.AUDIO ? 'm4a' : 'jpeg';
    const filename = `${crypto.randomUUID()}.${extension}`;

    return `${accountId}/${filename}`;
  }

  getFileUrl({
    fileKey,
  }: MealsBucketGateway.GenerateFileUrl['Input']): MealsBucketGateway.GenerateFileUrl['Output'] {
    return `https://${this.appConfig.cdns.mealsCDN}/${fileKey}`;
  }

  async getMetadata({
    fileKey,
  }: MealsBucketGateway.GetMetadata['Input']): Promise<
    MealsBucketGateway.GetMetadata['Output']
  > {
    const command = new HeadObjectCommand({
      Bucket: this.appConfig.storage.s3.mealsBucket,
      Key: fileKey,
    });

    const { Metadata = {} } = await s3Client.send(command);
    const accountId = Metadata['account-id'];
    const mealId = Metadata['meal-id'];

    if (!accountId || !mealId) {
      throw new Error(`[getMetadata] couldn't get metadata from ${fileKey}`);
    }

    return {
      accountId,
      mealId,
    };
  }
}

export namespace MealsBucketGateway {
  export type CreatePOST = {
    Input: {
      file: {
        key: string;
        inputType: Meal.InputType;
        size: number;
      };
      accountId: string;
      mealId: string;
    };

    Output: {
      uploadSignature: string;
    };
  };

  export type GenerateFileKey = {
    Input: {
      accountId: string;
      inputType: Meal.InputType;
    };

    Output: string;
  };

  export type GenerateFileUrl = {
    Input: {
      fileKey: string;
    };

    Output: string;
  };

  export type GetMetadata = {
    Input: {
      fileKey: string;
    };

    Output: {
      accountId: string;
      mealId: string;
    };
  };
}
