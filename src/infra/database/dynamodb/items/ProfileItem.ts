import { Profile } from '@application/entities/Profile';
import { AccountItem } from './AccountItem';

export class ProfileItem {
  static readonly type = 'Profile';

  private keys: ProfileItem.Keys;

  public constructor(public readonly attrs: ProfileItem.Attributes) {
    this.keys = {
      PK: ProfileItem.getPK(attrs.accountId),
      SK: ProfileItem.getSK(attrs.accountId),
    };
  }

  toItem(): ProfileItem.ItemType {
    return {
      ...this.keys,
      ...this.attrs,
      type: 'Profile',
    };
  }

  static fromEntity(profile: Profile) {
    return new ProfileItem({
      ...profile,
      createdAt: profile.createdAt.toISOString(),
      birthDate: profile.birthDate.toISOString(),
    });
  }

  static toEntity(profileItem: ProfileItem.ItemType) {
    return new Profile({
      ...profileItem,
      createdAt: new Date(profileItem.createdAt ?? new Date()),
      birthDate: new Date(profileItem.birthDate),
    });
  }

  static getPK(accountId: string): ProfileItem.Keys['PK'] {
    return `ACCOUNT#${accountId}`;
  }

  static getSK(accountId: string): ProfileItem.Keys['SK'] {
    return `ACCOUNT#${accountId}#PROFILE`;
  }
}

export namespace ProfileItem {
  export type Keys = {
    PK: AccountItem.Keys['PK'];
    SK: `ACCOUNT#${string}#PROFILE`;
  };

  export type Attributes = {
    accountId: string;
    name: string;
    gender: Profile.Gender;
    birthDate: string;
    height: number;
    weight: number;
    activityLevel: Profile.ActivityLevel;
    goal: Profile.Goal;
    createdAt: string;
  };

  export type ItemType = Keys &
    Attributes & {
      type: 'Profile';
    };
}
