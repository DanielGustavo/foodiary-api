import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { CreateMealController } from '@application/controllers/meals/CreateMealController';

const createMealController =
  Registry.getInstance().resolve(CreateMealController);
export const handler = lambdaFunctionAdapater(createMealController);
