import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { GetMealController } from '@application/controllers/meals/GetMealController';

export const handler = lambdaFunctionAdapater(GetMealController);
