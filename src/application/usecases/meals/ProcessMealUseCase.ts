import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class ProcessMealUseCase {
  constructor() {}

  async execute({
    mealId,
    accountId,
  }: ProcessMealUseCase.Input): Promise<ProcessMealUseCase.Output> {
    console.log({ mealId, accountId });
  }
}

export namespace ProcessMealUseCase {
  export type Input = {
    accountId: string;
    mealId: string;
  };

  export type Output = void;
}
