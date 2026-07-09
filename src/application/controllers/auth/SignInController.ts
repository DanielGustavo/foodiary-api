import { Controller } from '@application/contracts/Controller';
import {
  SignInSchema,
  signInSchema,
} from '@application/schemas/auth/signInSchema';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

import { SignInUseCase } from '@application/usecases/auth/SignInUseCase';

@Injectable()
@Schema(signInSchema)
export class SignInController extends Controller {
  constructor(private readonly signInUseCase: SignInUseCase) {
    super();
  }

  protected async handle(
    request: Controller.Request<'public', SignInSchema>,
  ): Promise<Controller.Response> {
    const { email, password } = request.body;

    const { accessToken, refreshToken } = await this.signInUseCase.execute({
      email,
      password,
    });

    return {
      statusCode: 200,
      body: {
        accessToken,
        refreshToken,
      },
    };
  }
}
