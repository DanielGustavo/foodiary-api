import { Controller } from '@application/contracts/Controller';
import {
  signUpSchema,
  SignUpSchema,
} from '@application/schemas/auth/signUpSchema';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

import { SignUpUseCase } from '@application/usecases/auth/SignUpUseCase';

@Injectable()
@Schema(signUpSchema)
export class SignUpController extends Controller {
  constructor(private readonly signUpUseCase: SignUpUseCase) {
    super();
  }

  protected async handle(
    request: Controller.Request<SignUpSchema>,
  ): Promise<Controller.Response> {
    const { account } = request.body;

    const { userId, token, refreshToken } = await this.signUpUseCase.execute({
      email: account.email,
      password: account.password,
    });

    return {
      statusCode: 201,
      body: {
        userId,
        token,
        refreshToken,
      },
    };
  }
}
