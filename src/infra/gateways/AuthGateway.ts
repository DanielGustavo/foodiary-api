import {
  InitiateAuthCommand,
  SignUpCommand,
} from '@aws-sdk/client-cognito-identity-provider';

import { cognitoClient } from '@infra/clients/cognitoClient';

import { Injectable } from '@kernel/decorators/Injectable';
import { AppConfig } from '@shared/config/AppConfig';

@Injectable()
export class AuthGateway {
  constructor(private readonly appConfig: AppConfig) {}

  async signUp({
    email,
    password,
    internalId,
  }: AuthGateway.SignUp['Input']): Promise<AuthGateway.SignUp['Output']> {
    const signUpCommand = new SignUpCommand({
      ClientId: this.appConfig.auth.cognito.userPoolClientId,
      Username: email,
      Password: password,
      UserAttributes: [
        {
          Name: 'custom:internalId',
          Value: internalId,
        },
      ],
    });

    const { UserSub: userId } = await cognitoClient.send(signUpCommand);

    if (!userId) {
      throw new Error(`Couldn't signup ${email}`);
    }

    return { userId };
  }

  async signIn({
    email,
    password,
  }: AuthGateway.SignIn['Input']): Promise<AuthGateway.SignIn['Output']> {
    const signInCommand = new InitiateAuthCommand({
      AuthFlow: 'USER_PASSWORD_AUTH',
      ClientId: this.appConfig.auth.cognito.userPoolClientId,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    });

    const { AuthenticationResult } = await cognitoClient.send(signInCommand);

    if (
      !AuthenticationResult?.AccessToken ||
      !AuthenticationResult.RefreshToken
    ) {
      throw new Error(`Couldn't auth: ${email}`);
    }

    return {
      accessToken: AuthenticationResult.AccessToken,
      refreshToken: AuthenticationResult.RefreshToken,
    };
  }
}

export namespace AuthGateway {
  export interface SignUp {
    Input: {
      email: string;
      password: string;
      internalId: string;
    };

    Output: {
      userId: string;
    };
  }

  export interface SignIn {
    Input: {
      email: string;
      password: string;
    };

    Output: {
      accessToken: string;
      refreshToken: string;
    };
  }
}
