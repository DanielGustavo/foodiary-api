import KSUID from 'ksuid';

export class Meal {
  readonly id: string;

  readonly accountId: string;

  public status: Meal.Status;

  public inputType: Meal.InputType;

  public inputFileKey: string;

  public name: string;

  public icon: string;

  public attempts: number;

  public foods: Meal.Food[];

  readonly createdAt: Date;

  constructor(params: Meal.Params) {
    this.id = params.id ?? KSUID.randomSync().string;
    this.accountId = params.accountId;
    this.status = params.status;
    this.inputType = params.inputType;
    this.inputFileKey = params.inputFileKey;
    this.name = params.name ?? '';
    this.icon = params.icon ?? '';
    this.foods = params.foods ?? [];
    this.attempts = params.attempts ?? 0;
    this.createdAt = params.createdAt ?? new Date();
  }
}

export namespace Meal {
  export type Params = {
    id?: string;
    accountId: string;
    status: Status;
    inputType: InputType;
    inputFileKey: string;
    name?: string;
    icon?: string;
    foods?: Food[];
    attempts?: number;
    createdAt?: Date;
  };

  export type Food = {
    name: string;
    quantity: string;
    calories: number;
    proteins: number;
    carbohydrates: number;
    fats: number;
  };

  export enum Status {
    UPLOADING = 'UPLOADING',
    QUEUED = 'QUEUED',
    PROCESSING = 'PROCESSING',
    SUCCESS = 'SUCCESS',
    FAILED = 'FAILED',
  }

  export enum InputType {
    PICTURE = 'PICTURE',
    AUDIO = 'AUDIO',
  }
}
