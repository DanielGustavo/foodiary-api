import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { ListMealsByDayController } from '@application/controllers/meals/ListMealsByDayController';

export const handler = lambdaFunctionAdapater(ListMealsByDayController);
