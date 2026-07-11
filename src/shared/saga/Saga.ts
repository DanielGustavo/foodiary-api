import { Injectable } from '@kernel/decorators/Injectable';

@Injectable()
export class Saga {
  private compensations: Saga.CompensationFn[] = [];

  addCompensation(compensation: Saga.CompensationFn) {
    this.compensations.unshift(compensation);
  }

  async compensate() {
    for await (const compensation of this.compensations) {
      try {
        await compensation();
      } catch (error) {
        console.log(error);
      }
    }
  }

  async run<TOutput>(wrappedFn: () => Promise<TOutput>) {
    try {
      return await wrappedFn();
    } catch (error) {
      this.compensate();

      throw error;
    }
  }
}

export namespace Saga {
  export type CompensationFn = () => Promise<void>;
}
