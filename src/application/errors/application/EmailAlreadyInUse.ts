import { ErrorCode } from '../ErrorCode';
import { HTTPError } from '../HTTPError';

export class EmailAlreadyInUse extends HTTPError {
  constructor() {
    super(409, ErrorCode.EMAIL_ALREADY_IN_USE, 'This email is already in use.');
  }
}
