import z from 'zod';

import { getSchema } from '@kernel/decorators/Schema';

type TRouteType = 'private' | 'public';

export abstract class Controller {
  protected abstract handle(
    request: Controller.Request<TRouteType>,
  ): Promise<Controller.Response>;

  public execute(request: Controller.Request<TRouteType>) {
    const schema = getSchema(this);

    let parsedBody = request.body;
    if (schema) {
      parsedBody = z.parse(schema, request.body);
    }

    return this.handle({ ...request, body: parsedBody });
  }
}

export namespace Controller {
  export type BaseRequest<
    TBody = Record<string, unknown>,
    TParams = Record<string, unknown>,
    TQueryParams = Record<string, unknown>,
  > = {
    body: TBody;
    params: TParams;
    queryParams: TQueryParams;
  };

  export type PrivateRequestRequest<
    TBody = Record<string, unknown>,
    TParams = Record<string, unknown>,
    TQueryParams = Record<string, unknown>,
  > = BaseRequest<TBody, TParams, TQueryParams> & {
    accountId: string;
  };

  export type PublicRequestRequest<
    TBody = Record<string, unknown>,
    TParams = Record<string, unknown>,
    TQueryParams = Record<string, unknown>,
  > = BaseRequest<TBody, TParams, TQueryParams> & {
    accountId: undefined;
  };

  export type Request<
    TType extends TRouteType = 'public',
    TBody = Record<string, unknown>,
    TParams = Record<string, unknown>,
    TQueryParams = Record<string, unknown>,
  > = TType extends 'private'
    ? PrivateRequestRequest<TBody, TParams, TQueryParams>
    : PublicRequestRequest<TBody, TParams, TQueryParams>;

  export type Response<TBody = unknown> = {
    statusCode: number;
    body?: TBody;
  };
}
