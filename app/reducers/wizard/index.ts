/* eslint-disable @typescript-eslint/default-param-last */
import { REHYDRATE } from 'redux-persist';

export interface WizardState {
  step: number;
}

export const initialState: WizardState = {
  step: 0,
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const onboardingWizardReducer = (state: WizardState = initialState, action: any): WizardState => {
  switch (action.type) {
    case REHYDRATE:
      return {
        ...initialState,
      };
    case 'SET_ONBOARDING_WIZARD_STEP':
      return {
        ...state,
        step: action.step,
      };
    default:
      return state;
  }
};
export default onboardingWizardReducer;
