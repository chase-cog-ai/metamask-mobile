interface LegacyState {
  engine?: {
    backgroundState?: {
      PreferencesController?: {
        openSeaEnabled?: boolean;
        displayNftMedia?: boolean;
      };
    };
  };
  user?: {
    nftDetectionDismissed?: boolean;
  };
}

export default function migrate(state: unknown) {
  const legacyState = state as LegacyState | undefined;
  if (
    legacyState?.engine?.backgroundState?.PreferencesController?.openSeaEnabled
  ) {
    legacyState.engine.backgroundState.PreferencesController.displayNftMedia =
      legacyState.engine.backgroundState.PreferencesController.openSeaEnabled ??
      true;

    delete legacyState.engine.backgroundState.PreferencesController
      .openSeaEnabled;
  }
  if (legacyState?.user?.nftDetectionDismissed) {
    delete legacyState.user.nftDetectionDismissed;
  }

  return state;
}
