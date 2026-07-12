import KSUID from 'ksuid';

export class Account {
  readonly id: string;

  readonly email: string;

  externalId?: string;

  readonly createdAt: Date;

  constructor(params: Account.Params) {
    this.id = params.id || KSUID.randomSync().string;
    this.email = params.email;
    this.externalId = params.externalId;
    this.createdAt = params.createdAt ?? new Date();
  }
}

export namespace Account {
  export type Params = {
    id?: string;
    email: string;
    externalId?: string;
    createdAt?: Date;
  };
}
