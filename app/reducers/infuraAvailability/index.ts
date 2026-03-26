/* eslint-disable @typescript-eslint/default-param-last */

export enum ActionType {
  INFURA_AVAILABILITY_BLOCKED = 'INFURA_AVAILABILITY_BLOCKED',
  INFURA_AVAILABILITY_NOT_BLOCKED = 'INFURA_AVAILABILITY_NOT_BLOCKED',
}

export const INFURA_AVAILABILITY_BLOCKED =
  ActionType.INFURA_AVAILABILITY_BLOCKED;
export const INFURA_AVAILABILITY_NOT_BLOCKED =
  ActionType.INFURA_AVAILABILITY_NOT_BLOCKED;

export interface InfuraAvailabilityState {
  isBlocked: boolean;
}

interface InfuraBlockedAction {
  type: typeof INFURA_AVAILABILITY_BLOCKED;
}

interface InfuraNotBlockedAction {
  type: typeof INFURA_AVAILABILITY_NOT_BLOCKED;
}

type Action = InfuraBlockedAction | InfuraNotBlockedAction;

export const initialState: InfuraAvailabilityState = {
  isBlocked: false,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getInfuraBlockedSelector = (state: any) =>
  state.infuraAvailability?.isBlocked;

const infuraAvailabilityReducer = (
  state: InfuraAvailabilityState = initialState,
  action: Action,
): InfuraAvailabilityState => {
  switch (action.type) {
    case INFURA_AVAILABILITY_BLOCKED:
      return {
        ...state,
        isBlocked: true,
      };
    case INFURA_AVAILABILITY_NOT_BLOCKED:
      return {
        ...state,
        isBlocked: false,
      };
    default:
      return state;
  }
};
export default infuraAvailabilityReducer;
