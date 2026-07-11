import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { Registry } from '@kernel/di/Registry';
import { GetMeController } from '@application/controllers/accounts/GetMeController';

const getMeController = Registry.getInstance().resolve(GetMeController);
export const handler = lambdaFunctionAdapater(getMeController);
