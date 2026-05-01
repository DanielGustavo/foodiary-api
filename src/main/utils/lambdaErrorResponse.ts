export function lambdaErrorResponse({
  statusCode,
  code,
  message,
}: {
  statusCode: number;
  code: string;
  message?: unknown;
}) {
  return {
    statusCode: statusCode,
    body: JSON.stringify({
      code,
      message,
    }),
  };
}
