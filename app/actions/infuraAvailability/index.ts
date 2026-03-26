import type { Action as ReduxAction } from 'redux';
import { ActionType } from '../../reducers/infuraAvailability';

export interface SetInfuraAvailabilityBlockedAction
  extends ReduxAction<ActionType.INFURA_AVAILABILITY_BLOCKED> {}

export interface SetInfuraAvailabilityNotBlockedAction
  extends ReduxAction<ActionType.INFURA_AVAILABILITY_NOT_BLOCKED> {}

export type Action =
  | SetInfuraAvailabilityBlockedAction
  | SetInfuraAvailabilityNotBlockedAction;

export function setInfuraAvailabilityBlocked(): SetInfuraAvailabilityBlockedAction {
  return {
    type: ActionType.INFURA_AVAILABILITY_BLOCKED,
  };
}

export function setInfuraAvailabilityNotBlocked(): SetInfuraAvailabilityNotBlockedAction {
  return {
    type: ActionType.INFURA_AVAILABILITY_NOT_BLOCKED,
  };
}
