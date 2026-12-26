import { Injectable } from '@kernel/decorator/Injectable';

@Injectable()
export class Saga {
  // Compensations live in the scope of each run: this instance is reused
  // between requests while the Lambda is warm, so it must stay stateless.
  async run<TResult>(fn: (context: Saga.Context) => Promise<TResult>): Promise<TResult> {
    const compensations: Saga.CompensationFn[] = [];

    try {
      return await fn({
        addCompensation: compensation => {
          compensations.unshift(compensation);
        },
      });
    } catch (error) {
      await this.compensate(compensations);
      throw error;
    }
  }

  private async compensate(compensations: Saga.CompensationFn[]) {
    for (const compensation of compensations) {
      try {
        await compensation();
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      }
    }
  }
}

export namespace Saga {
  export type CompensationFn = () => Promise<void>;

  export type Context = {
    addCompensation: (fn: CompensationFn) => void;
  };
}
