import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { ListMealsByDayController } from '@application/controllers/meals/ListMealsByDayController';

const listMealsByDay = Registry.getInstance().resolve(ListMealsByDayController);
export const handler = lambdaFunctionAdapater(listMealsByDay);
