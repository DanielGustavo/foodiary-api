import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { GetMeController } from '@application/controllers/accounts/GetMeController';

export const handler = lambdaFunctionAdapater(GetMeController);
