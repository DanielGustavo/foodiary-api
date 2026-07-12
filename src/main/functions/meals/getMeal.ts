import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { GetMealController } from '@application/controllers/meals/GetMealController';

const getMealController = Registry.getInstance().resolve(GetMealController);
export const handler = lambdaFunctionAdapater(getMealController);
