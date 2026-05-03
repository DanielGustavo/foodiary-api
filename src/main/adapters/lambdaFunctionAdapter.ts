import { APIGatewayProxyEventV2 } from 'aws-lambda';
import { ZodError } from 'zod';

import { parseLambdaBody } from '@main/utils/parseLambdaBody';
import { lambdaErrorResponse } from '@main/utils/lambdaErrorResponse';

import { Controller } from '@application/contracts/Controller';
import { HTTPError } from '@application/errors/HTTPError';
import { ErrorCode } from '@application/errors/ErrorCode';

export function lambdaFunctionAdapater(controller: Controller) {
  return async (event: APIGatewayProxyEventV2) => {
    try {
      const params = event.pathParameters ?? {};
      const queryParams = event.queryStringParameters ?? {};
      const body = parseLambdaBody(event.body);

      const response = await controller.execute({
        params,
        queryParams,
        body,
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
