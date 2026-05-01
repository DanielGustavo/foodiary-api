import { APIGatewayProxyEventV2 } from 'aws-lambda';

export function parseLambdaBody(
  body: APIGatewayProxyEventV2['body'],
): Record<string, unknown> {
  try {
    if (!body) {
      return {};
    }

    return JSON.parse(body);
  } catch {
    throw new Error('Malformed body.');
  }
}
