import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { ForgotPasswordController } from '@application/controllers/auth/ForgotPasswordController';

export const handler = lambdaFunctionAdapater(ForgotPasswordController);
