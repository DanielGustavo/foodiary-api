import { Meal } from '@application/entities/Meal';
import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { MealRepository } from '@infra/database/dynamodb/repositories/MealRepository';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class OnMealUploadedUseCase {
  constructor(private readonly mealRepository: MealRepository) {}

  async execute({
    mealId,
    accountId,
  }: OnMealUploadedUseCase.Input): Promise<OnMealUploadedUseCase.Output> {
    const meal = await this.mealRepository.findByIdAndAccount({
      accountId,
      mealId,
    });

    if (!meal) {
      throw new ResourceNotFound('Meal not found');
    }

    meal.status = Meal.Status.QUEUED;

    await this.mealRepository.save(meal);
  }
}

export namespace OnMealUploadedUseCase {
  export type Input = {
    accountId: string;
    mealId: string;
  };

  export type Output = void;
}
