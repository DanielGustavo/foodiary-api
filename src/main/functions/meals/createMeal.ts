import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { CreateMealController } from '@application/controllers/meals/CreateMealController';

export const handler = lambdaFunctionAdapater(CreateMealController);
