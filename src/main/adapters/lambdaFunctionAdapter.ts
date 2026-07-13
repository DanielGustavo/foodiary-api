import {
  APIGatewayProxyEventV2,
  APIGatewayProxyEventV2WithJWTAuthorizer,
} from 'aws-lambda';
import { ZodError } from 'zod';

import { parseLambdaBody } from '@main/utils/parseLambdaBody';
import { lambdaErrorResponse } from '@main/utils/lambdaErrorResponse';

import { Controller } from '@application/contracts/Controller';
import { HTTPError } from '@application/errors/HTTPError';
import { ErrorCode } from '@application/errors/ErrorCode';
import { Constructor } from '@shared/types/Constructor';
import { Registry } from '@kernel/di/Registry';

type Event = APIGatewayProxyEventV2 | APIGatewayProxyEventV2WithJWTAuthorizer;

export function lambdaFunctionAdapater(
  controllerImpl: Constructor<Controller>,
) {
  const controller = Registry.getInstance().resolve(controllerImpl);

  return async (event: Event) => {
    try {
      const params = event.pathParameters ?? {};
      const queryParams = event.queryStringParameters ?? {};
      const body = parseLambdaBody(event.body);

      let accountId: string | undefined;

      if ('authorizer' in event.requestContext) {
        const jwtClaims = event.requestContext.authorizer.jwt.claims;

        accountId = jwtClaims['internalId'] as string;
      }

      const response = await controller.execute({
        params,
        queryParams,
        body,
        accountId,
      });

      if (response.body) {
        response.body = JSON.stringify(response.body);
      }

      return response;
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        const issues = error.issues.map((issue) => ({
          field: issue.path.join('.'),
          error: issue.message,
        }));

        return lambdaErrorResponse({
          statusCode: 400,
          code: ErrorCode.INVALID,
          message: issues,
        });
      }

      if (error instanceof HTTPError) {
        return lambdaErrorResponse(error);
      }

      console.log(error);
      return lambdaErrorResponse({
        statusCode: 500,
        code: ErrorCode.INTENAL_SERVER_ERROR,
        message: 'Internal server error.',
      });
    }
  };
}
