import { Injectable } from '@kernel/decorators/Injectable';

import { env, EnvSchema } from './env';

@Injectable()
export class AppConfig {
  readonly auth: AppConfig.Auth = {
    cognito: {
      userPoolClientId: env.COGNITO_CLIENT_ID,
      userPoolId: env.COGNITO_POOL_ID,
    },
  };

  readonly database: AppConfig.Database = {
    dynamoDb: {
      mainTableName: env.MAIN_TABLE_NAME,
    },
  };

  readonly storage: AppConfig.Storage = {
    s3: {
      mealsBucket: env.MEALS_BUCKET,
    },
  };

  readonly cdns: AppConfig.CDNs = {
    mealsCDN: env.MEALS_CDN,
  };

  readonly queues: AppConfig.Queues = {
    sqs: {
      mealsQueueUrl: env.MEALS_QUEUE_URL,
    },
  };

  readonly ai: AppConfig.AI = {
    gemini: {
      apiKey: env.GEMINI_API_KEY,
    },
  };
}

export namespace AppConfig {
  export type Auth = {
    cognito: {
      userPoolClientId: EnvSchema['COGNITO_CLIENT_ID'];
      userPoolId: EnvSchema['COGNITO_POOL_ID'];
    };
  };

  export type Database = {
    dynamoDb: {
      mainTableName: EnvSchema['MAIN_TABLE_NAME'];
    };
  };

  export type Storage = {
    s3: {
      mealsBucket: EnvSchema['MEALS_BUCKET'];
    };
  };

  export type CDNs = {
    mealsCDN: EnvSchema['MEALS_CDN'];
  };

  export type Queues = {
    sqs: {
      mealsQueueUrl: EnvSchema['MEALS_QUEUE_URL'];
    };
  };

  export type AI = {
    gemini: {
      apiKey: EnvSchema['GEMINI_API_KEY'];
    };
  };
}
