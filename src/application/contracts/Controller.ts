import z from 'zod';

import { getSchema } from '../../kernel/decorators/Schema';

export abstract class Controller {
  protected abstract handle(
    request: Controller.Request,
  ): Promise<Controller.Response>;

  public execute(request: Controller.Request) {
    const schema = getSchema(this);

    let parsedBody = request.body;
    if (schema) {
      parsedBody = z.parse(schema, request.body);
    }

    return this.handle({ ...request, body: parsedBody });
  }
}

export namespace Controller {
  export type Request<
    TBody = Record<string, unknown>,
    TParams = Record<string, unknown>,
    TQueryParams = Record<string, unknown>,
  > = {
    body: TBody;
    params: TParams;
    queryParams: TQueryParams;
  };

  export type Response<TBody = unknown> = {
    statusCode: number;
    body?: TBody;
  };
}
