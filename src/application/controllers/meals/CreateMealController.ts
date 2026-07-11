import { Controller } from '@application/contracts/Controller';
import { Meal } from '@application/entities/Meal';
import {
  CreateMealSchema,
  createMealSchema,
} from '@application/schemas/meals/createMealSchema';
import { CreateMealUseCase } from '@application/usecases/meals/CreateMealUseCase';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

@Injectable()
@Schema(createMealSchema)
export class CreateMealController extends Controller {
  constructor(private readonly createMealUsecase: CreateMealUseCase) {
    super();
  }

  protected async handle(
    request: Controller.Request<'private', CreateMealSchema>,
  ): Promise<Controller.Response> {
    const { file } = request.body;

    const inputType =
      file.type === 'audio/m4a' ? Meal.InputType.AUDIO : Meal.InputType.PICTURE;

    const { mealId, uploadSignature } = await this.createMealUsecase.execute({
      file: {
        size: file.size,
        inputType: inputType,
      },
      accountId: request.accountId,
    });

    return {
      statusCode: 200,
      body: {
        mealId,
        uploadSignature,
      },
    };
  }
}
