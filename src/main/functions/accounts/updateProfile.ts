import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { Registry } from '@kernel/di/Registry';
import { UpdateProfileController } from '@application/controllers/accounts/UpdateProfileController';

const updateProfileController = Registry.getInstance().resolve(
  UpdateProfileController,
);
export const handler = lambdaFunctionAdapater(updateProfileController);
