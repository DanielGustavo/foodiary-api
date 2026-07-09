import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { ForgotPasswordController } from '@application/controllers/auth/ForgotPasswordController';

const forgotPasswordController = Registry.getInstance().resolve(
  ForgotPasswordController,
);
export const handler = lambdaFunctionAdapater(forgotPasswordController);
