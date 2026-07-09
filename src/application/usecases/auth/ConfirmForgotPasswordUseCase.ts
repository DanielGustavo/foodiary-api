import { AuthGateway } from '@infra/gateways/AuthGateway';

import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class ConfirmForgotPasswordUseCase {
  constructor(private readonly authGateway: AuthGateway) {}

  async execute({
    email,
    newPassword,
    confirmationCode,
  }: SignInUseCase.Input): Promise<SignInUseCase.Output> {
    await this.authGateway.confirmForgotPassword({
      email,
      confirmationCode,
      newPassword,
    });
  }
}

export namespace SignInUseCase {
  export type Input = {
    email: string;
    newPassword: string;
    confirmationCode: string;
  };

  export type Output = void;
}
