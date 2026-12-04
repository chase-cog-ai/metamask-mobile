/* eslint-disable @typescript-eslint/prefer-optional-chain -- kept unchanged from the JS implementation */
interface MigrationState {
  networkOnboarded?: {
    networkOnboardedState?: Record<string, unknown>;
  };
}

export default function migrate(persistedState: unknown) {
  const state = persistedState as MigrationState;
  if (state.networkOnboarded && state.networkOnboarded.networkOnboardedState) {
    state.networkOnboarded.networkOnboardedState = {};
  }
  return state;
}
