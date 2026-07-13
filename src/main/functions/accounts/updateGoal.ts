import 'reflect-metadata';

import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { UpdateGoalController } from '@application/controllers/accounts/UpdateGoalController';

export const handler = lambdaFunctionAdapater(UpdateGoalController);
