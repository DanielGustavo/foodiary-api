import { SQSHandler } from 'aws-lambda';

import { QueueEventHandler } from '@application/contracts/QueueEventHandler';
import { Constructor } from '@shared/types/Constructor';
import { Registry } from '@kernel/di/Registry';

export function lambdaSQSAdapter(
  queueEventHandlerImpl: Constructor<QueueEventHandler>,
): SQSHandler {
  const queueEventHandler = Registry.getInstance().resolve(
    queueEventHandlerImpl,
  );

  return async (event) => {
    await Promise.all(
      event.Records.map(
        async (record) =>
          await queueEventHandler.process(JSON.parse(record.body)),
      ),
    );
  };
}
