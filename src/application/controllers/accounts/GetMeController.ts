import { Controller } from '@application/contracts/Controller';
import { GetMeUsecase } from '@application/usecases/accounts/GetMeUsecase';

import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class GetMeController extends Controller {
  constructor(private readonly getMeUsecase: GetMeUsecase) {
    super();
  }

  async handle(
    request: Controller.Request<'private'>,
  ): Promise<Controller.Response> {
    const { accountId } = request;

    const { goal, profile } = await this.getMeUsecase.execute({
      accountId,
    });

    return {
      statusCode: 200,
      body: {
        goal,
        profile,
      },
    };
  }
}
