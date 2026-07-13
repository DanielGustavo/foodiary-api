import 'reflect-metadata';

import { MealUploadedFileEventHandler } from '@application/events/files/MealUploadedFileEventHandler';
import { Registry } from '@kernel/di/Registry';
import { lambdaS3Adapater } from '@main/adapters/lambdaS3Adapter';

const fileEventHandler = Registry.getInstance().resolve(
  MealUploadedFileEventHandler,
);
export const handler = lambdaS3Adapater(fileEventHandler);
