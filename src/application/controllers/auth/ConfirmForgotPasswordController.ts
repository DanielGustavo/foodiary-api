import { Controller } from '@application/contracts/Controller';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

import {
  ConfirmForgotPasswordSchema,
  confirmForgotPasswordSchema,
} from '@application/schemas/auth/confirmForgotPasswordSchema';
import { ConfirmForgotPasswordUseCase } from '@application/usecases/auth/ConfirmForgotPasswordUseCase';
import { BadRequest } from '@application/errors/BadRequest';

@Injectable()
@Schema(confirmForgotPasswordSchema)
export class ConfirmForgotPasswordController extends Controller {
  constructor(
    private readonly confirmForgotPasswordCase: ConfirmForgotPasswordUseCase,
  ) {
    super();
  }

  protected async handle(
    request: Controller.Request<'public', ConfirmForgotPasswordSchema>,
  ): Promise<Controller.Response> {
    try {
      const { email, confirmationCode, newPassword } = request.body;

      await this.confirmForgotPasswordCase.execute({
        email,
        confirmationCode,
        newPassword,
      });
    } catch {
      throw new BadRequest('Failed. Try again');
    }

    return {
      statusCode: 204,
    };
  }
}
