import { Controller } from '@application/contracts/Controller';
import { HelloSchema, helloSchema } from '@application/schemas/helloSchema';
import { HelloUsecase } from '@application/usecases/HelloUsecase';

import { Injectable } from '@kernel/decorators/Injectable';
import { Schema } from '@kernel/decorators/Schema';

@Injectable()
@Schema(helloSchema)
export class HelloController extends Controller {
  constructor(private readonly helloUsecase: HelloUsecase) {
    super();
  }

  async handle(
    request: Controller.Request<'private', HelloSchema>,
  ): Promise<Controller.Response> {
    const { body } = request;

    const { token } = this.helloUsecase.execute({
      name: body.name,
      email: body.profile.email,
    });

    return {
      statusCode: 200,
      body: {
        token: request.accountId,
      },
    };
  }
}
