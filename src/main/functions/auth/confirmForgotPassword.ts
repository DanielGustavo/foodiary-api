import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { ConfirmForgotPasswordController } from '@application/controllers/auth/ConfirmForgotPasswordController';

const confirmForgotPasswordController = Registry.getInstance().resolve(
  ConfirmForgotPasswordController,
);
export const handler = lambdaFunctionAdapater(confirmForgotPasswordController);
