export class Profile {
  readonly accountId: string;

  public name: string;

  public gender: Profile.Gender;

  public birthDate: Date;

  public height: number;

  public weight: number;

  readonly activityLevel: Profile.ActivityLevel;

  readonly goal: Profile.Goal;

  readonly createdAt: Date;

  constructor(params: Profile.Params) {
    this.accountId = params.accountId;
    this.name = params.name;
    this.gender = params.gender;
    this.birthDate = params.birthDate;
    this.height = params.height;
    this.weight = params.weight;
    this.activityLevel = params.activityLevel;
    this.goal = params.goal;
    this.createdAt = params.createdAt ?? new Date();
  }
}

export namespace Profile {
  export type Params = {
    accountId: string;
    name: string;
    gender: Gender;
    birthDate: Date;
    height: number;
    weight: number;
    activityLevel: ActivityLevel;
    goal: Goal;
    createdAt?: Date;
  };

  export enum Goal {
    LOSE,
    MAINTAIN,
    GAIN,
  }

  export enum ActivityLevel {
    SEDENTARY,
    LIGHT,
    MODERATE,
    HEAVY,
    ATHLETE,
  }

  export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
  }
}
