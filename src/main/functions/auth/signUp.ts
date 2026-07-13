import 'reflect-metadata';

import { SignUpController } from '@application/controllers/auth/SignUpController';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';

export const handler = lambdaFunctionAdapater(SignUpController);
