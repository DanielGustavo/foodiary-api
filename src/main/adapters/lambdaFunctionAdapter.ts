import { APIGatewayProxyEventV2 } from 'aws-lambda';

import { IController } from '../../application/contracts/Controller';
import { parseLambdaBody } from '../utils/parseLambdaBody';

export function lambdaFunctionAdapater(controller: IController) {
  return async (event: APIGatewayProxyEventV2) => {
    const params = event.pathParameters ?? {};
    const queryParams = event.queryStringParameters ?? {};
    const body = parseLambdaBody(event.body);

    const response = await controller.handle({
      params,
      queryParams,
      body,
    });

    if (response.body) {
      response.body = JSON.stringify(response.body);
    }

    return response;
  };
}
