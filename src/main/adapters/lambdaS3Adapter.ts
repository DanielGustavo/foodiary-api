import { S3Handler } from 'aws-lambda';

import { FileEventHandler } from '@application/contracts/FileEventHandler';
import { Constructor } from '@shared/types/Constructor';
import { Registry } from '@kernel/di/Registry';

export function lambdaS3Adapater(
  fileEventHandlerImpl: Constructor<FileEventHandler>,
): S3Handler {
  const fileEventHandler = Registry.getInstance().resolve(fileEventHandlerImpl);

  return async (event) => {
    const promises = await Promise.allSettled(
      event.Records.map((record) =>
        fileEventHandler.handle({ fileKey: record.s3.object.key }),
      ),
    );

    const errors = promises.filter((promise) => promise.status === 'rejected');

    errors.forEach((error) => {
      console.log(error.reason);
    });
  };
}
