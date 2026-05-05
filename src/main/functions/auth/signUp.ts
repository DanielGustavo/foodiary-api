import 'reflect-metadata';

import { SignUpController } from '@application/controllers/auth/SignUpController';
import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';

const signUpController = Registry.getInstance().resolve(SignUpController);
export const handler = lambdaFunctionAdapater(signUpController);
