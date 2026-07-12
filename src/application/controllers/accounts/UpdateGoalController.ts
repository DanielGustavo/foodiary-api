import { Controller } from '@application/contracts/Controller';
import {
  UpdateGoalSchema,
  updateGoalSchema,
} from '@application/schemas/accounts/updateGoalSchema';
import { UpdateGoalUsecase } from '@application/usecases/accounts/UpdateGoalUsecase';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

@Injectable()
@Schema(updateGoalSchema)
export class UpdateGoalController extends Controller {
  constructor(private readonly updateGoalUsecase: UpdateGoalUsecase) {
    super();
  }

  async handle(
    request: Controller.Request<'private', UpdateGoalSchema>,
  ): Promise<Controller.Response> {
    const { accountId } = request;
    const { goal } = request.body;

    await this.updateGoalUsecase.execute({ accountId, goal });

    return {
      statusCode: 204,
    };
  }
}
