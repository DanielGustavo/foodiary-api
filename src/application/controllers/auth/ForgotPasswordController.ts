import { Controller } from '@application/contracts/Controller';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

import { ForgotPasswordUseCase } from '@application/usecases/auth/ForgotPasswordUseCase';
import {
  ForgotPasswordSchema,
  forgotPasswordSchema,
} from '@application/schemas/auth/forgotPasswordSchema';

@Injectable()
@Schema(forgotPasswordSchema)
export class ForgotPasswordController extends Controller {
  constructor(private readonly forgotPasswordUseCase: ForgotPasswordUseCase) {
    super();
  }

  protected async handle(
    request: Controller.Request<'public', ForgotPasswordSchema>,
  ): Promise<Controller.Response> {
    try {
      const { email } = request.body;

      await this.forgotPasswordUseCase.execute({
        email,
      });
    } catch {
      //
    }

    return {
      statusCode: 204,
    };
  }
}
