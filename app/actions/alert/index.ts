import type { Action as ReduxAction } from 'redux';

export enum ActionType {
  SHOW_ALERT = 'SHOW_ALERT',
  HIDE_ALERT = 'HIDE_ALERT',
}

export interface ShowAlertAction
  extends ReduxAction<ActionType.SHOW_ALERT> {
  isVisible: boolean;
  autodismiss: number | null;
  content: string | null;
  data: unknown | null;
}

export interface HideAlertAction
  extends ReduxAction<ActionType.HIDE_ALERT> {}

export type Action = ShowAlertAction | HideAlertAction;

export function dismissAlert(): HideAlertAction {
  return {
    type: ActionType.HIDE_ALERT,
  };
}

export function showAlert({
  isVisible,
  autodismiss,
  content,
  data,
}: {
  isVisible: boolean;
  autodismiss: number | null;
  content: string | null;
  data: unknown | null;
}): ShowAlertAction {
  return {
    type: ActionType.SHOW_ALERT,
    isVisible,
    autodismiss,
    content,
    data,
  };
}
