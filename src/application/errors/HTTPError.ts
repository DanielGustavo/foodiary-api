export abstract class HTTPError {
  public statusCode: number;
  public code: string;
  public message?: unknown;

  public name: string;

  constructor(statusCode: number, code: string, message?: unknown) {
    this.name = 'HTTPError';
    this.statusCode = statusCode ?? 500;
    this.code = code;
    this.message = message;
  }
}
