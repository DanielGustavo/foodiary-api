import { Injectable } from '@kernel/decorators/Injectable';
import { AccountRepository } from '../repositories/AccountRepository';
import { ProfileRepository } from '../repositories/ProfileRepository';
import { GoalRepository } from '../repositories/GoalRepository';
import { UnitOfWork } from './UnitOfWork';
import { Account } from '@application/entities/Account';
import { Profile } from '@application/entities/Profile';
import { Goal } from '@application/entities/Goal';

@Injectable()
export class SignUpUnitOfWork extends UnitOfWork {
  constructor(
    private readonly accountRepository: AccountRepository,
    private readonly profileRepository: ProfileRepository,
    private readonly goalRepository: GoalRepository,
  ) {
    super();
  }

  async run({ profile, account, goal }: SignUpUnitOfWork.Input) {
    this.addPut(this.accountRepository.createPutCommandInput(account));
    this.addPut(this.profileRepository.createPutCommandInput(profile));
    this.addPut(this.goalRepository.createPutCommandInput(goal));

    await this.commit();
  }
}

export namespace SignUpUnitOfWork {
  export type Input = {
    account: Account;
    profile: Profile;
    goal: Goal;
  };
}
