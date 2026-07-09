import { Account } from '@application/entities/Account';
import { EmailAlreadyInUse } from '@application/errors/application/EmailAlreadyInUse';
import { AccountRepository } from '@infra/database/dynamodb/repositories/AccountRepository';
import { AuthGateway } from '@infra/gateways/AuthGateway';

import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class SignUpUseCase {
  constructor(
    private readonly authGateway: AuthGateway,
    private readonly accountRepository: AccountRepository,
  ) {}

  async execute({
    email,
    password,
  }: SignUpUseCase.Input): Promise<SignUpUseCase.Output> {
    const accountByEmail = await this.accountRepository.findByEmail(email);

    if (!!accountByEmail) {
      throw new EmailAlreadyInUse();
    }

    const newAccount = new Account({
      email,
    });

    const { userId: externalId } = await this.authGateway.signUp({
      email,
      password,
      internalId: newAccount.id,
    });

    newAccount.externalId = externalId;
    await this.accountRepository.create(newAccount);

    const { accessToken, refreshToken } = await this.authGateway.signIn({
      email,
      password,
    });

    return {
      accessToken,
      refreshToken,
    };
  }
}

export namespace SignUpUseCase {
  export type Input = {
    email: string;
    password: string;
  };

  export type Output = {
    accessToken: string;
    refreshToken: string;
  };
}
