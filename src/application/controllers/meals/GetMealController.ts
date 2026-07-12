import { Controller } from '@application/contracts/Controller';
import { GetMealUseCase } from '@application/usecases/meals/GetMealUseCase';

import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class GetMealController extends Controller {
  constructor(private readonly getMealUsecase: GetMealUseCase) {
    super();
  }

  protected async handle(
    request: GetMealController.Request,
  ): Promise<Controller.Response> {
    const { accountId } = request;
    const { mealId } = request.params;

    const { meal } = await this.getMealUsecase.execute({ accountId, mealId });

    return {
      statusCode: 200,
      body: {
        meal,
      },
    };
  }
}

export namespace GetMealController {
  export type Params = {
    mealId: string;
  };

  export type Request = Controller.Request<
    'private',
    Controller.Request['body'],
    Params,
    Controller.Request['queryParams']
  >;
}
