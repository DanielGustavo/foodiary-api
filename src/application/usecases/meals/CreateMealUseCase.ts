import { Meal } from '@application/entities/Meal';
import { MealRepository } from '@infra/database/dynamodb/repositories/MealRepository';
import { MealsBucketGateway } from '@infra/gateways/MealsBucketGateway';
import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class CreateMealUseCase {
  constructor(
    private readonly mealsBucketGateway: MealsBucketGateway,
    private readonly mealRepository: MealRepository,
  ) {}

  async execute({
    file,
    accountId,
  }: CreateMealUseCase.Input): Promise<CreateMealUseCase.Output> {
    const fileKey = MealsBucketGateway.generateFileKey({
      accountId,
      inputType: file.inputType,
    });

    const meal = new Meal({
      inputType: file.inputType,
      status: Meal.Status.UPLOADING,
      accountId,
      inputFileKey: fileKey,
    });

    const [, { uploadSignature }] = await Promise.all([
      this.mealRepository.create(meal),
      this.mealsBucketGateway.createPOST({
        accountId,
        mealId: meal.id,
        file: {
          inputType: file.inputType,
          size: file.size,
          key: fileKey,
        },
      }),
    ]);

    return { uploadSignature, mealId: meal.id };
  }
}

export namespace CreateMealUseCase {
  export type Input = {
    file: {
      size: number;
      inputType: Meal.InputType;
    };
    accountId: string;
  };

  export type Output = {
    uploadSignature: string;
    mealId: string;
  };
}
