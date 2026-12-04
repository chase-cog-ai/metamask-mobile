declare module '@metamask/ethjs-query' {
  /** Any EIP-1193 / `sendAsync` style provider object accepted by ethjs-rpc. */
  export type EthQueryProvider = object;

  export interface EthQueryOptions {
    debug?: boolean;
    logger?: Pick<Console, 'log'>;
    jsonSpace?: number;
  }

  export default class Eth {
    /** Throws at runtime when `provider` is not an object. */
    constructor(
      provider: EthQueryProvider | undefined,
      options?: EthQueryOptions,
    );
    setProvider(provider: EthQueryProvider): void;
  }
}
