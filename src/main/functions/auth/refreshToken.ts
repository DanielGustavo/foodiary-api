import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { RefreshTokenController } from '@application/controllers/auth/RefreshTokenController';

const refreshTokenController = Registry.getInstance().resolve(
  RefreshTokenController,
);
export const handler = lambdaFunctionAdapater(refreshTokenController);
