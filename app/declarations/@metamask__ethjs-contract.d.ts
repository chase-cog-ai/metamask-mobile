declare module '@metamask/ethjs-contract' {
  import type Eth from '@metamask/ethjs-query';

  export interface EthContractAbiItem {
    name?: string;
    type: string;
    inputs?: readonly { name: string; type: string; indexed?: boolean }[];
    outputs?: readonly { name: string; type: string }[];
    constant?: boolean;
    payable?: boolean;
    stateMutability?: string;
    anonymous?: boolean;
  }

  /** Decoded call result, keyed both by output index and by output name. */
  export type EthContractCallResult = Record<number | string, unknown>;

  export interface EthContractInstance {
    [method: string]: (...args: unknown[]) => Promise<EthContractCallResult>;
  }

  export interface EthContractFactory {
    at(address: string): EthContractInstance;
    new: (...args: unknown[]) => Promise<string>;
  }

  export type EthContractFn = (
    contractABI: readonly EthContractAbiItem[],
    contractBytecode?: string,
    contractDefaultTxObject?: Record<string, unknown>,
  ) => EthContractFactory;

  /** Callable with or without `new`; both return the contract factory function. */
  const EthContract: {
    new (query: Eth): EthContractFn;
    (query: Eth): EthContractFn;
  };
  export default EthContract;
}
