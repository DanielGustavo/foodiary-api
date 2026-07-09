import { ErrorCode } from '../ErrorCode';
import { HTTPError } from '../HTTPError';

export class InvalidRefreshToken extends HTTPError {
  constructor() {
    super(
      403,
      ErrorCode.INVALID_REFRESH_TOKEN,
      'This refresh token is invalid.',
    );
  }
}
