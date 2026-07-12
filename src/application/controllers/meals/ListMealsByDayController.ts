import { Controller } from '@application/contracts/Controller';
import { listMealsByDayAndAccountSchema } from '@application/schemas/meals/listMealsByDaySchema';
import { ListMealsByDayUseCase } from '@application/usecases/meals/ListMealsUseCase';

import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class ListMealsByDayController extends Controller {
  constructor(private readonly listMealsUseCase: ListMealsByDayUseCase) {
    super();
  }

  protected async handle(
    request: Controller.Request<'private'>,
  ): Promise<Controller.Response> {
    const { accountId } = request;

    const queryParams = listMealsByDayAndAccountSchema.parse(
      request.queryParams,
    );
    const { date } = queryParams;

    const { meals } = await this.listMealsUseCase.execute({ date, accountId });

    return {
      statusCode: 200,
      body: {
        meals,
      },
    };
  }
}
