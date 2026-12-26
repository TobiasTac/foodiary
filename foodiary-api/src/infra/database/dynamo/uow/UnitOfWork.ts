import { PutCommandInput, TransactWriteCommand, TransactWriteCommandInput } from '@aws-sdk/lib-dynamodb';
import { dynamoClient } from '@infra/clients/dynamoClient';

export abstract class UnitOfWork {
  // Items live in the scope of each transaction: this instance is reused
  // between requests while the Lambda is warm, so it must stay stateless.
  protected async transaction(fn: (context: UnitOfWork.Context) => void): Promise<void> {
    const transactItems: NonNullable<TransactWriteCommandInput['TransactItems']> = [];

    fn({
      addPut: putInput => {
        transactItems.push({ Put: putInput });
      },
    });

    await dynamoClient.send(
      new TransactWriteCommand({
        TransactItems: transactItems,
      }),
    );
  }
}

export namespace UnitOfWork {
  export type Context = {
    addPut: (putInput: PutCommandInput) => void;
  };
}
