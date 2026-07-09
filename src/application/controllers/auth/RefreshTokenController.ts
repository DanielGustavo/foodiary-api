import { Controller } from '@application/contracts/Controller';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

import { RefreshTokenUseCase } from '@application/usecases/auth/RefreshTokenUseCase';
import {
  RefreshTokenSchema,
  refreshTokenSchema,
} from '@application/schemas/auth/refreshTokenSchema';

@Injectable()
@Schema(refreshTokenSchema)
export class RefreshTokenController extends Controller {
  constructor(private readonly refreshTokenUseCase: RefreshTokenUseCase) {
    super();
  }

  protected async handle(
    request: Controller.Request<'public', RefreshTokenSchema>,
  ): Promise<Controller.Response> {
    const { refreshToken } = request.body;

    const result = await this.refreshTokenUseCase.execute({
      refreshToken,
    });

    return {
      statusCode: 200,
      body: {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      },
    };
  }
}
