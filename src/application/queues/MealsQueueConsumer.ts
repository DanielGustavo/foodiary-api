import { QueueEventHandler } from '@application/contracts/QueueEventHandler';
import { ProcessMealUseCase } from '@application/usecases/meals/ProcessMealUseCase';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class MealsQueueConsumer implements QueueEventHandler {
  constructor(private readonly processMealUseCase: ProcessMealUseCase) {}

  async process({ accountId, mealId }: MealsQueueConsumer.Input) {
    await this.processMealUseCase.execute({ mealId, accountId });
  }
}

export namespace MealsQueueConsumer {
  export type Input = {
    accountId: string;
    mealId: string;
  };
}
