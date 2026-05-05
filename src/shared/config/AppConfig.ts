import { Injectable } from '@kernel/decorators/Injectable';

import { env, EnvSchema } from './env';

@Injectable()
export class AppConfig {
  readonly auth: AppConfig.Auth = {
    cognito: {
      userPoolClientId: env.COGNITO_CLIENT_ID,
    },
  };
}

export namespace AppConfig {
  export type Auth = {
    cognito: {
      userPoolClientId: EnvSchema['COGNITO_CLIENT_ID'];
    };
  };
}
