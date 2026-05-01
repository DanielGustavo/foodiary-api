import { IController } from '../contracts/Controller';

export class HelloController implements IController {
  async handle(request: IController.Request): Promise<IController.Response> {
    return {
      statusCode: 200,
      body: {
        body: request.body,
        params: request.params,
        queryParams: request.queryParams,
      },
    };
  }
}
