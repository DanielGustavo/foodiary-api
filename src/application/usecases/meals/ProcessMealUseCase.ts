import { Meal } from '@application/entities/Meal';
import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { MealsAiGateway } from '@infra/ai/gateways/MealsAiGateway';
import { MealRepository } from '@infra/database/dynamodb/repositories/MealRepository';
import { Injectable } from '@kernel/decorators/Injectable';

const MAX_ATTEMPTS = 2;

@Injectable()
export class ProcessMealUseCase {
  constructor(
    private readonly mealRepository: MealRepository,
    private readonly mealsAiGateway: MealsAiGateway,
  ) {}

  async execute({
    mealId,
    accountId,
  }: ProcessMealUseCase.Input): Promise<ProcessMealUseCase.Output> {
    const meal = await this.mealRepository.findByIdAndAccount({
      mealId,
      accountId,
    });

    if (!meal) {
      throw new ResourceNotFound('Meal not found.');
    }

    if (meal.status === Meal.Status.SUCCESS) {
      return;
    }

    if (meal.status === Meal.Status.UPLOADING) {
      throw new Error(`Meal "${meal.id}" is still uploading`);
    }

    if (meal.status === Meal.Status.PROCESSING) {
      throw new Error(`Meal "${meal.id}" is already processing`);
    }

    try {
      meal.status = Meal.Status.PROCESSING;
      meal.attempts += 1;

      await this.mealRepository.save(meal);
      const { name, foods, icon } = await this.mealsAiGateway.process({ meal });

      meal.name = name;
      meal.foods = foods;
      meal.icon = icon;
      meal.status = Meal.Status.SUCCESS;

      await this.mealRepository.save(meal);
    } catch (error) {
      meal.status =
        meal.attempts >= MAX_ATTEMPTS ? Meal.Status.FAILED : Meal.Status.QUEUED;

      await this.mealRepository.save(meal);

      throw error;
    }
  }
}

export namespace ProcessMealUseCase {
  export type Input = {
    accountId: string;
    mealId: string;
  };

  export type Output = void;
}
