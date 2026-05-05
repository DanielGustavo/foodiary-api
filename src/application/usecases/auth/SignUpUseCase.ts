import { AuthGateway } from '@infra/gateways/AuthGateway';

import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class SignUpUseCase {
  constructor(private readonly authGateway: AuthGateway) {}

  async execute({
    email,
    password,
  }: SignUpUseCase.Input): Promise<SignUpUseCase.Output> {
    const { userId } = await this.authGateway.signUp({
      email,
      password,
    });

    return {
      userId,
      token: 'token',
      refreshToken: 'refreshToken',
    };
  }
}

export namespace SignUpUseCase {
  export type Input = {
    email: string;
    password: string;
  };

  export type Output = {
    userId: string;
    token: string;
    refreshToken: string;
  };
}
