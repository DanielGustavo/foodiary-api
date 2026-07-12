import { Meal } from '@application/entities/Meal';
import { ResourceNotFound } from '@application/errors/application/ResourceNotFound';
import { MealRepository } from '@infra/database/dynamodb/repositories/MealRepository';
import { MealsBucketGateway } from '@infra/gateways/MealsBucketGateway';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class GetMealUseCase {
  constructor(
    private readonly mealRepository: MealRepository,
    private readonly mealsBucketGateway: MealsBucketGateway,
  ) {}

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

    const inputFileUrl = this.mealsBucketGateway.getFileUrl({
      fileKey: meal.inputFileKey,
    });

    return {
      meal: {
        id: meal.id,
        inputFileUrl,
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
      inputFileUrl: string;
      name?: string;
      icon?: string;
      foods?: Meal.Food[];
      createdAt?: Date;
    };
  };
}
