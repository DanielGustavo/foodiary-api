import 'reflect-metadata';

import { APIGatewayProxyEventV2 } from 'aws-lambda';

import { HelloController } from '@application/controllers/HelloController';
import { lambdaFunctionAdapater } from '@main/adapters/lambdaFunctionAdapter';
import { Registry } from '@kernel/di/Registry';

const helloController = Registry.getInstance().resolve(HelloController);
export const handler = lambdaFunctionAdapater(helloController);
