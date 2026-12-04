import TransactionTypes from '../../core/TransactionTypes';
import type { SecurityAlertResponse } from '../../components/Views/confirmations/legacy/components/BlockaidBanner/BlockaidBanner.types';
import type {
  TransactionAssetType,
  TransactionSelectedAsset,
  TransactionStateTransaction,
} from '../../reducers/transaction';

const {
  ASSET: { ETH, ERC20, ERC721 },
} = TransactionTypes;

// TODO(ts-migration): callers pass arbitrary transaction/meta fields that are merged into state
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TransactionObjectUpdate = Record<string, any>;

/**
 * Clears transaction object completely
 */
export function resetTransaction(): { type: 'RESET_TRANSACTION' } {
  return {
    type: 'RESET_TRANSACTION',
  };
}

/**
 * Starts a new transaction state with an asset
 *
 * @param {object} selectedAsset - Asset to start the transaction with
 */
export function newAssetTransaction(selectedAsset: TransactionSelectedAsset): {
  type: 'NEW_ASSET_TRANSACTION';
  selectedAsset: TransactionSelectedAsset;
  assetType: TransactionAssetType;
} {
  return {
    type: 'NEW_ASSET_TRANSACTION',
    selectedAsset,
    assetType: selectedAsset.isETH
      ? ETH
      : selectedAsset.tokenId
      ? ERC721
      : ERC20,
  };
}

/**
 * Sets transaction to address and ensRecipient in case is available
 *
 * @param {string} from - Address to send the transaction from
 * @param {string} to - Address to send the transaction to
 * @param {string} ensRecipient - Resolved ens name to send the transaction to
 * @param {string} transactionToName - Resolved address book name for to address
 * @param {string} transactionFromName - Resolved address book name for from address
 */
export function setRecipient(
  from: string,
  to: string,
  ensRecipient?: string,
  transactionToName?: string,
  transactionFromName?: string,
): {
  type: 'SET_RECIPIENT';
  from: string;
  to: string;
  ensRecipient?: string;
  transactionToName?: string;
  transactionFromName?: string;
} {
  return {
    type: 'SET_RECIPIENT',
    from,
    to,
    ensRecipient,
    transactionToName,
    transactionFromName,
  };
}

/**
 * Sets asset as selectedAsset
 *
 * @param {object} selectedAsset - Asset to start the transaction with
 */
export function setSelectedAsset(selectedAsset: TransactionSelectedAsset): {
  type: 'SET_SELECTED_ASSET';
  selectedAsset: TransactionSelectedAsset;
  assetType?: TransactionAssetType;
} {
  return {
    type: 'SET_SELECTED_ASSET',
    selectedAsset,
    assetType: selectedAsset.isETH
      ? ETH
      : selectedAsset.tokenId
      ? ERC721
      : ERC20,
  };
}

/**
 * Sets transaction object to be sent
 *
 * @param {object} transaction - Transaction object with from, to, data, gas, gasPrice, value
 */
export function prepareTransaction(transaction: TransactionStateTransaction): {
  type: 'PREPARE_TRANSACTION';
  transaction: TransactionStateTransaction;
} {
  return {
    type: 'PREPARE_TRANSACTION',
    transaction,
  };
}

export function setTransactionSecurityAlertResponse(
  transactionId: string | undefined,
  securityAlertResponse: SecurityAlertResponse,
): {
  type: 'SET_TRANSACTION_SECURITY_ALERT_RESPONSE';
  transactionId: string | undefined;
  securityAlertResponse: SecurityAlertResponse;
} {
  return {
    type: 'SET_TRANSACTION_SECURITY_ALERT_RESPONSE',
    transactionId,
    securityAlertResponse,
  };
}

/**
 * Sets any attribute in transaction object
 *
 * @param {object} transaction - New transaction object
 */
export function setTransactionObject(transaction: TransactionObjectUpdate): {
  type: 'SET_TRANSACTION_OBJECT';
  transaction: TransactionObjectUpdate;
} {
  return {
    type: 'SET_TRANSACTION_OBJECT',
    transaction,
  };
}

/**
 * Sets the current transaction ID only.
 *
 * @param {object} transactionId - Id of the current transaction.
 */
export function setTransactionId(transactionId: string): {
  type: 'SET_TRANSACTION_ID';
  transactionId: string;
} {
  return {
    type: 'SET_TRANSACTION_ID',
    transactionId,
  };
}

/**
 * Enable selectable tokens (ERC20 and Ether) to send in a transaction
 *
 * @param {object} asset - Asset to start the transaction with
 */
export function setTokensTransaction(asset: TransactionSelectedAsset): {
  type: 'SET_TOKENS_TRANSACTION';
  asset: TransactionSelectedAsset;
} {
  return {
    type: 'SET_TOKENS_TRANSACTION',
    asset,
  };
}

/**
 * Enable Ether only to send in a transaction
 *
 * @param {object} transaction - Transaction additional object
 */
export function setEtherTransaction(transaction: TransactionObjectUpdate): {
  type: 'SET_ETHER_TRANSACTION';
  transaction: TransactionObjectUpdate;
} {
  return {
    type: 'SET_ETHER_TRANSACTION',
    transaction,
  };
}

export function setNonce(nonce: number): { type: 'SET_NONCE'; nonce: number } {
  return {
    type: 'SET_NONCE',
    nonce,
  };
}

export function setProposedNonce(proposedNonce: number): {
  type: 'SET_PROPOSED_NONCE';
  proposedNonce: number;
} {
  return {
    type: 'SET_PROPOSED_NONCE',
    proposedNonce,
  };
}

export function setMaxValueMode(maxValueMode: boolean): {
  type: 'SET_MAX_VALUE_MODE';
  maxValueMode: boolean;
} {
  return {
    type: 'SET_MAX_VALUE_MODE',
    maxValueMode,
  };
}

export function setTransactionValue(value: string): {
  type: 'SET_TRANSACTION_VALUE';
  value: string;
} {
  return {
    type: 'SET_TRANSACTION_VALUE',
    value,
  };
}

export type TransactionAction = ReturnType<
  | typeof resetTransaction
  | typeof newAssetTransaction
  | typeof setRecipient
  | typeof setSelectedAsset
  | typeof prepareTransaction
  | typeof setTransactionSecurityAlertResponse
  | typeof setTransactionObject
  | typeof setTransactionId
  | typeof setTokensTransaction
  | typeof setEtherTransaction
  | typeof setNonce
  | typeof setProposedNonce
  | typeof setMaxValueMode
  | typeof setTransactionValue
>;
