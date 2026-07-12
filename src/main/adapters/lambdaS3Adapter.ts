import { S3Handler } from 'aws-lambda';

import { FileEventHandler } from '@application/contracts/FileEventHandler';

export function lambdaS3Adapater(
  fileEventHandler: FileEventHandler,
): S3Handler {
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
