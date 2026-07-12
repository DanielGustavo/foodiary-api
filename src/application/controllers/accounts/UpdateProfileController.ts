import { Controller } from '@application/contracts/Controller';
import {
  UpdateProfileSchema,
  updateProfileSchema,
} from '@application/schemas/accounts/updateProfileSchema';
import { UpdateProfileUsecase } from '@application/usecases/accounts/UpdateProfileUsecase';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

@Injectable()
@Schema(updateProfileSchema)
export class UpdateProfileController extends Controller {
  constructor(private readonly updateProfileUsecase: UpdateProfileUsecase) {
    super();
  }

  async handle(
    request: Controller.Request<'private', UpdateProfileSchema>,
  ): Promise<Controller.Response> {
    const { accountId } = request;
    const { profile } = request.body;

    await this.updateProfileUsecase.execute({ accountId, profile });

    return {
      statusCode: 204,
    };
  }
}
