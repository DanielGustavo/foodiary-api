import 'reflect-metadata';

import { MealUploadedFileEventHandler } from '@application/events/files/MealUploadedFileEventHandler';
import { lambdaS3Adapater } from '@main/adapters/lambdaS3Adapter';

export const handler = lambdaS3Adapater(MealUploadedFileEventHandler);
