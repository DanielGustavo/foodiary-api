import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { SignInController } from '@application/controllers/auth/SignInController';

export const handler = lambdaFunctionAdapater(SignInController);
