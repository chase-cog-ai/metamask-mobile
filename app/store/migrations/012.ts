interface LegacyCollectiblesControllerState {
  allCollectibles: unknown;
  allCollectibleContracts: unknown;
  ignoredCollectibles: unknown;
  [key: string]: unknown;
}

interface LegacyBackgroundState {
  CollectiblesController: LegacyCollectiblesControllerState;
  CollectibleDetectionController: unknown;
  NftController?: Record<string, unknown>;
  NftDetectionController?: unknown;
  PreferencesController: {
    useCollectibleDetection: unknown;
    useNftDetection?: unknown;
    [key: string]: unknown;
  };
}

interface MigrationState {
  engine: {
    backgroundState: LegacyBackgroundState;
  };
}

export default function migrate(persistedState: unknown) {
  const state = persistedState as MigrationState;
  const {
    allCollectibles,
    allCollectibleContracts,
    ignoredCollectibles,
    ...unexpectedCollectiblesControllerState
  } = state.engine.backgroundState.CollectiblesController;
  state.engine.backgroundState.NftController = {
    ...unexpectedCollectiblesControllerState,
    allNfts: allCollectibles,
    allNftContracts: allCollectibleContracts,
    ignoredNfts: ignoredCollectibles,
  };
  delete (state.engine.backgroundState as Partial<LegacyBackgroundState>)
    .CollectiblesController;

  state.engine.backgroundState.NftDetectionController =
    state.engine.backgroundState.CollectibleDetectionController;
  delete (state.engine.backgroundState as Partial<LegacyBackgroundState>)
    .CollectibleDetectionController;

  state.engine.backgroundState.PreferencesController.useNftDetection =
    state.engine.backgroundState.PreferencesController.useCollectibleDetection;
  delete (
    state.engine.backgroundState.PreferencesController as Partial<
      LegacyBackgroundState['PreferencesController']
    >
  ).useCollectibleDetection;

  return state;
}
