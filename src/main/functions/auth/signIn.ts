import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { SignInController } from '@application/controllers/auth/SignInController';

const signInController = Registry.getInstance().resolve(SignInController);
export const handler = lambdaFunctionAdapater(signInController);
