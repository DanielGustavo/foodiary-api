import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { Registry } from '@kernel/di/Registry';
import { UpdateGoalController } from '@application/controllers/accounts/UpdateGoalController';

const updateGoalController =
  Registry.getInstance().resolve(UpdateGoalController);
export const handler = lambdaFunctionAdapater(updateGoalController);
