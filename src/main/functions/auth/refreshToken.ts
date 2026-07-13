import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { RefreshTokenController } from '@application/controllers/auth/RefreshTokenController';

export const handler = lambdaFunctionAdapater(RefreshTokenController);
