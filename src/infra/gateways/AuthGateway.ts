import { SignUpCommand } from '@aws-sdk/client-cognito-identity-provider';

import { cognitoClient } from '@infra/clients/cognitoClient';

import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';

@Injectable()
export class AuthGateway {
  constructor(private readonly appConfig: AppConfig) {}

  async signUp({
    email,
    password,
  }: AuthGateway.SignUp['Input']): Promise<AuthGateway.SignUp['Output']> {
    const signUpCommand = new SignUpCommand({
      ClientId: this.appConfig.auth.cognito.userPoolClientId,
      Username: email,
      Password: password,
    });

    const { UserSub: userId } = await cognitoClient.send(signUpCommand);

    if (!userId) {
      throw new Error(`Couldn't signup ${email}`);
    }

    return { userId };
  }
}

export namespace AuthGateway {
  export interface SignUp {
    Input: {
      email: string;
      password: string;
    };

    Output: {
      userId: string;
    };
  }
}
