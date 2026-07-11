import { Goal } from '@application/entities/Goal';
import { AccountItem } from './AccountItem';

export class GoalItem {
  static readonly type = 'Goal';

  private keys: GoalItem.Keys;

  public constructor(public readonly attrs: GoalItem.Attributes) {
    this.keys = {
      PK: GoalItem.getPK(attrs.accountId),
      SK: GoalItem.getSK(attrs.accountId),
    };
  }

  toItem(): GoalItem.ItemType {
    return {
      ...this.keys,
      ...this.attrs,
      type: 'Goal',
    };
  }

  static fromEntity(goal: Goal) {
    return new GoalItem({
      ...goal,
      createdAt: goal.createdAt.toISOString(),
    });
  }

  static toEntity(goalItem: GoalItem.ItemType) {
    return new Goal({
      ...goalItem,
      createdAt: new Date(goalItem.createdAt ?? new Date()),
    });
  }

  static getPK(accountId: string): GoalItem.Keys['PK'] {
    return `ACCOUNT#${accountId}`;
  }

  static getSK(accountId: string): GoalItem.Keys['SK'] {
    return `ACCOUNT#${accountId}#GOAL`;
  }
}

export namespace GoalItem {
  export type Keys = {
    PK: AccountItem.Keys['PK'];
    SK: `ACCOUNT#${string}#GOAL`;
  };

  export type Attributes = {
    id: string;
    accountId: string;
    calories: number;
    carbohydrates: number;
    fats: number;
    proteins: number;
    createdAt?: string;
  };

  export type ItemType = Keys &
    Attributes & {
      type: 'Goal';
    };
}
