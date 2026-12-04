import { ETHERSCAN_SUPPORTED_CHAIN_IDS } from '@metamask/preferences-controller';

interface LegacyState {
  privacy?: {
    thirdPartyApiMode?: boolean;
  };
  engine?: {
    backgroundState?: {
      PreferencesController?: {
        showIncomingTransactions?: Record<string, boolean>;
      };
    };
  };
}

export default function migrate(state: unknown) {
  const legacyState = state as LegacyState | undefined;
  try {
    Object.values(ETHERSCAN_SUPPORTED_CHAIN_IDS).forEach((hexChainId) => {
      const thirdPartyApiMode = legacyState?.privacy?.thirdPartyApiMode ?? true;
      if (
        legacyState?.engine?.backgroundState?.PreferencesController
          ?.showIncomingTransactions
      ) {
        legacyState.engine.backgroundState.PreferencesController.showIncomingTransactions =
          {
            ...legacyState.engine.backgroundState.PreferencesController
              .showIncomingTransactions,
            [hexChainId]: thirdPartyApiMode,
          };
      } else if (legacyState?.engine?.backgroundState?.PreferencesController) {
        legacyState.engine.backgroundState.PreferencesController.showIncomingTransactions =
          { [hexChainId]: thirdPartyApiMode };
      }
    });

    if (legacyState?.privacy?.thirdPartyApiMode !== undefined) {
      delete legacyState.privacy.thirdPartyApiMode;
    }

    return state;
  } catch (e) {
    return state;
  }
}
