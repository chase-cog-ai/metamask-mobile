import { captureException } from '@sentry/react-native';
import { isObject } from '@metamask/utils';

interface LegacyPhishingControllerState {
  listState?: unknown;
  hotlistLastFetched?: number;
  stalelistLastFetched?: number;
}

interface LegacyState {
  engine: {
    backgroundState: {
      KeyringController?: unknown;
      PhishingController?: LegacyPhishingControllerState;
    };
  };
}

/**
 * This migration is to free space of unused data in the user devices
 * regarding the phishing list property listState, that is no longer used
 *
 **/
export default function migrate(state: unknown) {
  const legacyState = state as LegacyState;
  const keyringControllerState =
    legacyState.engine.backgroundState.KeyringController;
  if (!isObject(keyringControllerState)) {
    captureException(
      // We are not returning state not to stop the flow of Vault recovery
      new Error(
        `Migration 26: Invalid vault in KeyringController: '${typeof keyringControllerState}'`,
      ),
    );
  }
  const phishingControllerState =
    legacyState.engine.backgroundState.PhishingController;
  if (phishingControllerState?.listState) {
    // phishingControllerState is the same object as PhishingController here.
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    delete legacyState.engine.backgroundState.PhishingController!.listState;
  } else {
    captureException(
      new Error(
        `Migration 26: Invalid PhishingControllerState controller state: '${JSON.stringify(
          legacyState.engine.backgroundState.PhishingController,
        )}'`,
      ),
    );
  }

  if (
    phishingControllerState?.hotlistLastFetched &&
    phishingControllerState?.stalelistLastFetched
  ) {
    // This will make the list be fetched again when the user updates the app
    /* eslint-disable @typescript-eslint/no-non-null-assertion -- phishingControllerState is the same object as PhishingController here */
    legacyState.engine.backgroundState.PhishingController!.hotlistLastFetched = 0;
    legacyState.engine.backgroundState.PhishingController!.stalelistLastFetched = 0;
    /* eslint-enable @typescript-eslint/no-non-null-assertion */
  } else {
    captureException(
      new Error(
        `Migration 26: Invalid PhishingControllerState hotlist and stale list fetched: '${JSON.stringify(
          legacyState.engine.backgroundState.PhishingController,
        )}'`,
      ),
    );
  }

  return state;
}
