import { Account } from '@application/entities/Account';
import { Goal } from '@application/entities/Goal';
import { Profile } from '@application/entities/Profile';
import { EmailAlreadyInUse } from '@application/errors/application/EmailAlreadyInUse';
import { GoalCalculator } from '@application/services/GoalCalculator';
import { AccountRepository } from '@infra/database/dynamodb/repositories/AccountRepository';
import { SignUpUnitOfWork } from '@infra/database/dynamodb/uow/SignUpUnitOfWork';
import { AuthGateway } from '@infra/gateways/AuthGateway';

import { Injectable } from '@kernel/decorators/Injectable';
import { Saga } from '@shared/saga/Saga';

@Injectable()
export class SignUpUseCase {
  constructor(
    private readonly authGateway: AuthGateway,
    private readonly accountRepository: AccountRepository,
    private readonly signUpUow: SignUpUnitOfWork,
    private readonly saga: Saga,
  ) {}

  async execute({
    account,
    profile,
  }: SignUpUseCase.Input): Promise<SignUpUseCase.Output> {
    return this.saga.run(async () => {
      const { email, password } = account;
      const accountByEmail = await this.accountRepository.findByEmail(email);

      if (!!accountByEmail) {
        throw new EmailAlreadyInUse();
      }

      const newAccount = new Account({
        email: email,
      });

      const { userId: externalId } = await this.authGateway.signUp({
        email: email,
        password: password,
        internalId: newAccount.id,
      });

      this.saga.addCompensation(() => {
        return this.authGateway.deleteUser({ externalId });
      });

      newAccount.externalId = externalId;

      const newProfile = new Profile({ ...profile, accountId: newAccount.id });

      const { calories, fats, proteins, carbohydrates } =
        GoalCalculator.calculate(newProfile);

      const newGoal = new Goal({
        calories,
        fats,
        proteins,
        carbohydrates,
        accountId: newAccount.id,
      });

      await this.signUpUow.run({
        profile: newProfile,
        account: newAccount,
        goal: newGoal,
      });

      const { accessToken, refreshToken } = await this.authGateway.signIn({
        email,
        password,
      });

      return {
        accessToken,
        refreshToken,
      };
    });
  }
}

export namespace SignUpUseCase {
  export type Input = {
    account: {
      email: string;
      password: string;
    };
    profile: {
      name: string;
      gender: Profile.Gender;
      birthDate: Date;
      weight: number;
      height: number;
      activityLevel: Profile.ActivityLevel;
      goal: Profile.Goal;
    };
  };

  export type Output = {
    accessToken: string;
    refreshToken: string;
  };
}
