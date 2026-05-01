import 'reflect-metadata';

import { APIGatewayProxyEventV2 } from 'aws-lambda';

import { HelloController } from '../../application/controllers/HelloController';
import { lambdaFunctionAdapater } from '../adapters/lambdaFunctionAdapter';

const helloController = new HelloController();

export const handler = lambdaFunctionAdapater(helloController);
