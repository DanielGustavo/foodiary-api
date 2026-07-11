import { InvalidRefreshToken } from '@application/errors/application/InvalidRefreshToken';
import {
  AdminDeleteUserCommand,
  ConfirmForgotPasswordCommand,
  ForgotPasswordCommand,
  GetTokensFromRefreshTokenCommand,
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

  async refreshToken({
    refreshToken,
  }: AuthGateway.RefreshToken['Input']): Promise<
    AuthGateway.RefreshToken['Output']
  > {
    try {
      const command = new GetTokensFromRefreshTokenCommand({
        ClientId: this.appConfig.auth.cognito.userPoolClientId,
        RefreshToken: refreshToken,
      });

      const { AuthenticationResult, ...rest } =
        await cognitoClient.send(command);

      if (
        !AuthenticationResult?.AccessToken ||
        !AuthenticationResult.RefreshToken
      ) {
        throw new InvalidRefreshToken();
      }

      return {
        accessToken: AuthenticationResult.AccessToken,
        refreshToken: AuthenticationResult.RefreshToken,
      };
    } catch {
      throw new InvalidRefreshToken();
    }
  }

  async forgotPassword({
    email,
  }: AuthGateway.ForgotPassword['Input']): Promise<
    AuthGateway.ForgotPassword['Output']
  > {
    try {
      const command = new ForgotPasswordCommand({
        ClientId: this.appConfig.auth.cognito.userPoolClientId,
        Username: email,
      });

      await cognitoClient.send(command);
    } catch (e) {
      console.log(e);
    }
  }

  async confirmForgotPassword({
    email,
    confirmationCode,
    newPassword,
  }: AuthGateway.ConfirmForgotPassword['Input']): Promise<
    AuthGateway.ConfirmForgotPassword['Output']
  > {
    const command = new ConfirmForgotPasswordCommand({
      ClientId: this.appConfig.auth.cognito.userPoolClientId,
      ConfirmationCode: confirmationCode,
      Username: email,
      Password: newPassword,
    });

    await cognitoClient.send(command);
  }

  async deleteUser({
    externalId,
  }: AuthGateway.DeleteUser['Input']): Promise<
    AuthGateway.DeleteUser['Output']
  > {
    const command = new AdminDeleteUserCommand({
      Username: externalId,
      UserPoolId: this.appConfig.auth.cognito.userPoolId,
    });

    await cognitoClient.send(command);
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

  export interface RefreshToken {
    Input: {
      refreshToken: string;
    };

    Output: {
      accessToken: string;
      refreshToken: string;
    };
  }

  export interface ForgotPassword {
    Input: {
      email: string;
    };

    Output: void;
  }

  export interface ConfirmForgotPassword {
    Input: {
      email: string;
      confirmationCode: string;
      newPassword: string;
    };

    Output: void;
  }

  export interface DeleteUser {
    Input: {
      externalId: string;
    };

    Output: void;
  }
}
