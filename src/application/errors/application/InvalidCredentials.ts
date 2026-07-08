import { ErrorCode } from '../ErrorCode';
import { HTTPError } from '../HTTPError';

export class InvalidCredentials extends HTTPError {
  constructor() {
    super(401, ErrorCode.INVALID_CREDENTIALS, 'Email or password is wrong');
  }
}
