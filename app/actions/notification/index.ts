/**
 * This file contains all the actions related to the in app (old/v1) notification system.
 */
import type { Action as ReduxAction } from 'redux';
import { ActionType, NotificationItem } from '../../reducers/notification';

export interface HideCurrentNotificationAction
  extends ReduxAction<ActionType.HIDE_CURRENT_NOTIFICATION> {}

export interface HideNotificationByIdAction
  extends ReduxAction<ActionType.HIDE_NOTIFICATION_BY_ID> {
  id: string;
}

export interface ModifyOrShowTransactionNotificationAction
  extends ReduxAction<ActionType.MODIFY_OR_SHOW_TRANSACTION_NOTIFICATION> {
  autodismiss: number;
  transaction: { id: string; [key: string]: unknown };
  status: string;
}

export interface ModifyOrShowSimpleNotificationAction
  extends ReduxAction<ActionType.MODIFY_OR_SHOW_SIMPLE_NOTIFICATION> {
  autodismiss: number;
  title: string;
  description: string;
  status: string;
}

export interface ReplaceNotificationByIdAction
  extends ReduxAction<ActionType.REPLACE_NOTIFICATION_BY_ID> {
  notification: NotificationItem;
  id: string;
}

export interface RemoveNotificationByIdAction
  extends ReduxAction<ActionType.REMOVE_NOTIFICATION_BY_ID> {
  id: string;
}

export interface RemoveCurrentNotificationAction
  extends ReduxAction<ActionType.REMOVE_CURRENT_NOTIFICATION> {}

export interface ShowSimpleNotificationAction
  extends ReduxAction<ActionType.SHOW_SIMPLE_NOTIFICATION> {
  id: string;
  autodismiss: number;
  title: string;
  description: string;
  status: string;
}

export interface ShowTransactionNotificationAction
  extends ReduxAction<ActionType.SHOW_TRANSACTION_NOTIFICATION> {
  autodismiss: number;
  transaction: { id: string; [key: string]: unknown };
  status: string;
}

export interface RemoveNotVisibleNotificationsAction
  extends ReduxAction<ActionType.REMOVE_NOT_VISIBLE_NOTIFICATIONS> {}

export type Action =
  | HideCurrentNotificationAction
  | HideNotificationByIdAction
  | ModifyOrShowTransactionNotificationAction
  | ModifyOrShowSimpleNotificationAction
  | ReplaceNotificationByIdAction
  | RemoveNotificationByIdAction
  | RemoveCurrentNotificationAction
  | ShowSimpleNotificationAction
  | ShowTransactionNotificationAction
  | RemoveNotVisibleNotificationsAction;

export function hideCurrentNotification(): HideCurrentNotificationAction {
  return {
    type: ActionType.HIDE_CURRENT_NOTIFICATION,
  };
}

export function hideNotificationById(id: string): HideNotificationByIdAction {
  return {
    type: ActionType.HIDE_NOTIFICATION_BY_ID,
    id,
  };
}

export function modifyOrShowTransactionNotificationById({
  autodismiss,
  transaction,
  status,
}: {
  autodismiss: number;
  transaction: { id: string; [key: string]: unknown };
  status: string;
}): ModifyOrShowTransactionNotificationAction {
  return {
    type: ActionType.MODIFY_OR_SHOW_TRANSACTION_NOTIFICATION,
    autodismiss,
    transaction,
    status,
  };
}

export function modifyOrShowSimpleNotificationById({
  autodismiss,
  title,
  description,
  status,
}: {
  autodismiss: number;
  title: string;
  description: string;
  status: string;
}): ModifyOrShowSimpleNotificationAction {
  return {
    type: ActionType.MODIFY_OR_SHOW_SIMPLE_NOTIFICATION,
    autodismiss,
    title,
    description,
    status,
  };
}

export function replaceNotificationById(
  notification: NotificationItem,
): ReplaceNotificationByIdAction {
  return {
    type: ActionType.REPLACE_NOTIFICATION_BY_ID,
    notification,
    id: notification.id,
  };
}

export function removeNotificationById(
  id: string,
): RemoveNotificationByIdAction {
  return {
    type: ActionType.REMOVE_NOTIFICATION_BY_ID,
    id,
  };
}

export function removeCurrentNotification(): RemoveCurrentNotificationAction {
  return {
    type: ActionType.REMOVE_CURRENT_NOTIFICATION,
  };
}

export function showSimpleNotification({
  autodismiss,
  title,
  description,
  status,
  id,
}: {
  autodismiss: number;
  title: string;
  description: string;
  status: string;
  id: string;
}): ShowSimpleNotificationAction {
  return {
    id,
    type: ActionType.SHOW_SIMPLE_NOTIFICATION,
    autodismiss,
    title,
    description,
    status,
  };
}

export function showTransactionNotification({
  autodismiss,
  transaction,
  status,
}: {
  autodismiss: number;
  transaction: { id: string; [key: string]: unknown };
  status: string;
}): ShowTransactionNotificationAction {
  return {
    type: ActionType.SHOW_TRANSACTION_NOTIFICATION,
    autodismiss,
    transaction,
    status,
  };
}

export function removeNotVisibleNotifications(): RemoveNotVisibleNotificationsAction {
  return {
    type: ActionType.REMOVE_NOT_VISIBLE_NOTIFICATIONS,
  };
}
