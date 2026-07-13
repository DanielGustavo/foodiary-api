import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { ConfirmForgotPasswordController } from '@application/controllers/auth/ConfirmForgotPasswordController';

export const handler = lambdaFunctionAdapater(ConfirmForgotPasswordController);
