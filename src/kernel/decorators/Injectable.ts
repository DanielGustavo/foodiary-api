import 'reflect-metadata';

import { Registry } from '@kernel/di/Registry';
import { Constructor } from '@shared/types/Constructor';

export function Injectable() {
  return (target: Constructor) => {
    Registry.getInstance().register(target);
  };
}
