import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class HelloUsecase {
  execute({ name, email }: HelloUsecase.Input): HelloUsecase.Output {
    return {
      token: `${name}-${email}`,
    };
  }
}

export namespace HelloUsecase {
  export type Input = {
    name: string;
    email: string;
  };

  export type Output = {
    token: string;
  };
}
