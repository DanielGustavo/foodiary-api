import { ErrorCode } from './ErrorCode';
import { HTTPError } from './HTTPError';

export class BadRequest extends HTTPError {
  constructor(message: string) {
    super(400, ErrorCode.BAD_REQUEST, message);
    this.name = 'BadRequest';
  }
}
