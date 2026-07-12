import { Meal } from '@application/entities/Meal';
import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { MealRepository } from '@infra/database/dynamodb/repositories/MealRepository';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class GetMealUseCase {
  constructor(private readonly mealRepository: MealRepository) {}

  async execute({
    mealId,
    accountId,
  }: GetMealUseCase.Input): Promise<GetMealUseCase.Output> {
    const meal = await this.mealRepository.findByIdAndAccount({
      accountId,
      mealId,
    });

    if (!meal) {
      throw new ResourceNotFound('Meal not found');
    }

    return {
      meal: {
        id: meal.id,
        inputFileKey: meal.inputFileKey,
        inputType: meal.inputType,
        status: meal.status,
        createdAt: meal.createdAt,
        foods: meal.foods,
        icon: meal.icon,
        name: meal.name,
      },
    };
  }
}

export namespace GetMealUseCase {
  export type Input = {
    accountId: string;
    mealId: string;
  };

  export type Output = {
    meal: {
      id: string;
      status: Meal.Status;
      inputType: Meal.InputType;
      inputFileKey: string;
      name?: string;
      icon?: string;
      foods?: Meal.Food[];
      createdAt?: Date;
    };
  };
}
