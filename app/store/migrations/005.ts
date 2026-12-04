interface LegacyAssetsControllerState {
  allTokens: unknown;
  ignoredTokens: unknown;
  allCollectibles: unknown;
  allCollectibleContracts: unknown;
  ignoredCollectibles: unknown;
}

interface LegacyBackgroundState {
  AssetsController: LegacyAssetsControllerState;
  TokensController?: {
    allTokens: unknown;
    ignoredTokens: unknown;
  };
  CollectiblesController?: {
    allCollectibles: unknown;
    allCollectibleContracts: unknown;
    ignoredCollectibles: unknown;
  };
}

interface MigrationState {
  engine: {
    backgroundState: LegacyBackgroundState;
  };
}

export default function migrate(persistedState: unknown) {
  const state = persistedState as MigrationState;
  state.engine.backgroundState.TokensController = {
    allTokens: state.engine.backgroundState.AssetsController.allTokens,
    ignoredTokens: state.engine.backgroundState.AssetsController.ignoredTokens,
  };

  state.engine.backgroundState.CollectiblesController = {
    allCollectibles:
      state.engine.backgroundState.AssetsController.allCollectibles,
    allCollectibleContracts:
      state.engine.backgroundState.AssetsController.allCollectibleContracts,
    ignoredCollectibles:
      state.engine.backgroundState.AssetsController.ignoredCollectibles,
  };

  delete (state.engine.backgroundState as Partial<LegacyBackgroundState>)
    .AssetsController;

  return state;
}
