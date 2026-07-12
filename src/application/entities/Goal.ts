import KSUID from 'ksuid';

export class Goal {
  readonly id: string;

  readonly accountId: string;

  public calories: number;

  public carbohydrates: number;

  public fats: number;

  public proteins: number;

  readonly createdAt: Date;

  constructor(params: Goal.Params) {
    this.id = params.id ?? KSUID.randomSync().string;
    this.accountId = params.accountId;
    this.calories = params.calories;
    this.carbohydrates = params.carbohydrates;
    this.fats = params.fats;
    this.proteins = params.proteins;
    this.createdAt = params.createdAt ?? new Date();
  }
}

export namespace Goal {
  export type Params = {
    id?: string;
    accountId: string;
    calories: number;
    carbohydrates: number;
    fats: number;
    proteins: number;
    createdAt?: Date;
  };

  export enum Goal {
    LOSE,
    MAINTAIN,
    GAIN,
  }

  export enum ActivityLevel {
    SEDENTARY,
    LOW,
    MODERATE,
    HEAVY,
    ATHLETE,
  }

  export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
  }
}
