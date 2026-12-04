import { NetworkType } from '@metamask/controller-utils';

interface LegacyTransactionMeta {
  chainId?: string;
  rawTransaction?: string;
  transactionHash?: string;
  origin?: string;
  time?: number;
  transaction?: Record<string, unknown>;
}

interface LegacyNetworkConfiguration {
  chainId?: string;
  rpcUrl?: string;
}

interface LegacyProviderConfig {
  chainId?: string;
  type?: string;
}

interface LegacyNetworkControllerState {
  providerConfig?: LegacyProviderConfig;
  networkConfigurations?: Record<string, LegacyNetworkConfiguration>;
}

interface LegacyState {
  engine: {
    backgroundState: {
      TransactionController?: {
        transactions?: LegacyTransactionMeta[];
        submitHistory?: unknown[];
      };
      NetworkController?: LegacyNetworkControllerState;
    };
  };
}

/**
 * Populate the submitHistory in the TransactionController using any
 * transaction metadata entries that have a rawTransaction value.
 * @param state - Redux state
 * @returns
 */
export default function migrate(state: unknown) {
  const legacyState = state as LegacyState;
  const backgroundState = legacyState.engine.backgroundState;

  const transactionControllerState = backgroundState.TransactionController;

  if (!transactionControllerState) return state;

  const transactions = transactionControllerState.transactions || [];
  const networkControllerState =
    backgroundState.NetworkController || ({} as LegacyNetworkControllerState);
  const providerConfig =
    networkControllerState.providerConfig || ({} as LegacyProviderConfig);

  const networkConfigurations =
    networkControllerState.networkConfigurations || {};

  const submitHistory = transactions
    .filter((tx) => tx.rawTransaction?.length)
    .map((tx) => {
      const matchingProviderConfig =
        providerConfig.chainId === tx.chainId ? providerConfig : undefined;

      const matchingNetworkConfigurations = Object.values(
        networkConfigurations,
      ).filter((c) => c.chainId === tx.chainId);

      const networkUrl = matchingNetworkConfigurations.map((c) => c.rpcUrl);

      const networkType = matchingProviderConfig
        ? matchingProviderConfig.type
        : matchingNetworkConfigurations?.length
        ? NetworkType.rpc
        : undefined;

      return {
        chainId: tx.chainId,
        hash: tx.transactionHash,
        migration: true,
        networkType,
        networkUrl,
        origin: tx.origin,
        time: tx.time,
        transaction: tx.transaction,
        rawTransaction: tx.rawTransaction,
      };
    });

  // transactionControllerState is the same object as TransactionController here.
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  legacyState.engine.backgroundState.TransactionController!.submitHistory =
    submitHistory;

  return state;
}
