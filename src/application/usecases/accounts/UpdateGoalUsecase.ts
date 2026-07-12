import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { GoalRepository } from '@infra/database/dynamodb/repositories/GoalRepository';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class UpdateGoalUsecase {
  constructor(private readonly goalRepository: GoalRepository) {}

  async execute({
    accountId,
    goal: goalInfo,
  }: UpdateGoalUsecase.Input): Promise<UpdateGoalUsecase.Output> {
    const goal = await this.goalRepository.findById(accountId);

    if (!goal) {
      throw new ResourceNotFound('Goal not found.');
    }

    goal.calories = goalInfo.calories;
    goal.carbohydrates = goalInfo.carbohydrates;
    goal.fats = goalInfo.fats;
    goal.proteins = goalInfo.proteins;

    await this.goalRepository.save(goal);
  }
}

export namespace UpdateGoalUsecase {
  export type Input = {
    accountId: string;
    goal: {
      calories: number;
      carbohydrates: number;
      fats: number;
      proteins: number;
    };
  };

  export type Output = void;
}
