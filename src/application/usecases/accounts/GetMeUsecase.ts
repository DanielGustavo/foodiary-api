import { Profile } from '@application/entities/Profile';
import { GetProfileAndGoalQuery } from '@application/queries/GetProfileAndGoalQuery';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class GetMeUsecase {
  constructor(
    private readonly getProfileAndGoalQuery: GetProfileAndGoalQuery,
  ) {}

  async execute({
    accountId,
  }: GetMeUsecase.Input): Promise<GetMeUsecase.Output> {
    const { goal, profile } = await this.getProfileAndGoalQuery.execute({
      accountId,
    });

    return {
      goal,
      profile,
    };
  }
}

export namespace GetMeUsecase {
  export type Input = {
    accountId: string;
  };

  export type Output = {
    profile: ProfileItemType;
    goal: GoalItemType;
  };

  export type ProfileItemType = {
    name: string;
    gender: Profile.Gender;
    birthDate: string;
    height: number;
    weight: number;
  };

  export type GoalItemType = {
    calories: number;
    carbohydrates: number;
    fats: number;
    proteins: number;
  };
}
