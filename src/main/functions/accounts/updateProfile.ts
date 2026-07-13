import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { UpdateProfileController } from '@application/controllers/accounts/UpdateProfileController';

export const handler = lambdaFunctionAdapater(UpdateProfileController);
