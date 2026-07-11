import { ErrorCode } from '../ErrorCode';
import { HTTPError } from '../HTTPError';

export class ResourceNotFound extends HTTPError {
  constructor(message?: string) {
    super(404, ErrorCode.RESOURCE_NOT_FOUND, message ?? 'Resource not found.');
  }
}
