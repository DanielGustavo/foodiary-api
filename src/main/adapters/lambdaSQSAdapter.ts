import { SQSHandler } from 'aws-lambda';

import { QueueEventHandler } from '@application/contracts/QueueEventHandler';

export function lambdaSQSAdapter(
  queueEventHandler: QueueEventHandler,
): SQSHandler {
  return async (event) => {
    await Promise.all(
      event.Records.map(
        async (record) =>
          await queueEventHandler.process(JSON.parse(record.body)),
      ),
    );
  };
}
