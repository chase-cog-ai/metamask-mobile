import type { Action as ReduxAction } from 'redux';
import { ActionType } from '../../reducers/collectibles';

export interface AddFavoriteCollectibleAction
  extends ReduxAction<ActionType.ADD_FAVORITE_COLLECTIBLE> {
  selectedAddress: string;
  chainId: string;
  collectible: { tokenId: string; address: string };
}

export interface RemoveFavoriteCollectibleAction
  extends ReduxAction<ActionType.REMOVE_FAVORITE_COLLECTIBLE> {
  selectedAddress: string;
  chainId: string;
  collectible: { tokenId: string; address: string };
}

export type Action =
  | AddFavoriteCollectibleAction
  | RemoveFavoriteCollectibleAction;

export const addFavoriteCollectible = (
  selectedAddress: string,
  chainId: string,
  collectible: { tokenId: string; address: string },
): AddFavoriteCollectibleAction => ({
  type: ActionType.ADD_FAVORITE_COLLECTIBLE,
  selectedAddress,
  chainId,
  collectible,
});

export const removeFavoriteCollectible = (
  selectedAddress: string,
  chainId: string,
  collectible: { tokenId: string; address: string },
): RemoveFavoriteCollectibleAction => ({
  type: ActionType.REMOVE_FAVORITE_COLLECTIBLE,
  selectedAddress,
  chainId,
  collectible,
});
