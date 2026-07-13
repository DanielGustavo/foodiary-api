import { Meal } from '@application/entities/Meal';

export class MealItem {
  static readonly type = 'Meal';

  private keys: MealItem.Keys;

  public constructor(public readonly attrs: MealItem.Attributes) {
    this.keys = {
      PK: MealItem.getPK({ accountId: attrs.accountId, mealId: attrs.id }),
      SK: MealItem.getSK(attrs.id),
      GSI1PK: MealItem.getGSI1PK({
        accountId: attrs.accountId,
        date: attrs.createdAt ? new Date(attrs.createdAt) : new Date(),
      }),
      GSI1SK: MealItem.getGSI1SK(attrs.id),
    };
  }

  toItem(): MealItem.ItemType {
    return {
      ...this.keys,
      ...this.attrs,
      type: 'Meal',
    };
  }

  static fromEntity(meal: Meal) {
    return new MealItem({
      ...meal,
      createdAt: meal.createdAt.toISOString(),
    });
  }

  static toEntity(mealItem: MealItem.ItemType) {
    return new Meal({
      ...mealItem,
      createdAt: new Date(mealItem.createdAt ?? new Date()),
    });
  }

  static getPK({
    mealId,
    accountId,
  }: MealItem.getPKInput): MealItem.Keys['PK'] {
    return `ACCOUNT#${accountId}#MEAL#${mealId}`;
  }

  static getSK(mealId: string): MealItem.Keys['SK'] {
    return `MEAL#${mealId}`;
  }

  static getGSI1PK({
    accountId,
    date,
  }: MealItem.getGSI1PKInput): MealItem.Keys['GSI1PK'] {
    const year = String(date.getFullYear());
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDay()).padStart(2, '0');

    return `ACCOUNT#${accountId}#MEAL#${year}-${month}-${day}`;
  }

  static getGSI1SK(mealId: string): MealItem.Keys['GSI1SK'] {
    return `MEAL#${mealId}`;
  }
}

export namespace MealItem {
  export type Keys = {
    PK: `ACCOUNT#${string}#MEAL#${string}`;
    SK: `MEAL#${string}`;
    GSI1PK: `ACCOUNT#${string}#MEAL#${string}-${string}-${string}`;
    GSI1SK: `MEAL#${string}`;
  };

  export type Attributes = {
    id: string;
    accountId: string;
    status: Meal.Status;
    inputType: Meal.InputType;
    inputFileKey: string;
    name: string;
    icon: string;
    foods: Meal.Food[];
    attempts: number;
    createdAt: string;
  };

  export type getGSI1PKInput = {
    date: Date;
    accountId: string;
  };

  export type getPKInput = {
    mealId: string;
    accountId: string;
  };

  export type ItemType = Keys &
    Attributes & {
      type: 'Meal';
    };
}
