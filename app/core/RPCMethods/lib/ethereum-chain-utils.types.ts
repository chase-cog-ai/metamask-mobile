import type { Hex, Json } from '@metamask/utils';
import type { NetworkConfiguration } from '@metamask/network-controller';

export interface RequestUserApprovalArgs {
  type: string;
  requestData?: Record<string, unknown>;
  origin?: string;
}

export type RequestUserApproval = (
  args: RequestUserApprovalArgs,
) => Promise<unknown>;

export interface AddEthereumChainParam {
  chainId?: unknown;
  chainName?: unknown;
  blockExplorerUrls?: unknown;
  nativeCurrency?: { decimals?: unknown; symbol?: unknown } | null;
  rpcUrls?: unknown;
  iconUrls?: unknown;
}

/**
 * Network configuration accepted by `switchToNetwork`. Includes legacy
 * fields that older network configuration shapes may still carry.
 */
export interface SwitchNetworkConfiguration {
  rpcEndpoints: { url: string; networkClientId?: string }[];
  defaultRpcEndpointIndex: number;
  name?: string;
  chainName?: string;
  nickname?: string;
  shortName?: string;
  ticker?: string;
  color?: string;
  networkType?: string;
}

export interface EthereumChainHooks {
  getCaveat: (args: {
    target: string;
    caveatType: string;
  }) => { value: Json } | undefined;
  requestPermittedChainsPermissionIncrementalForOrigin: (options: {
    origin: string;
    chainId: Hex;
    autoApprove: boolean;
  }) => unknown;
  hasApprovalRequestsForOrigin?: () => boolean;
  toNetworkConfiguration?: unknown;
  fromNetworkConfiguration?: unknown;
  rejectApprovalRequestsForOrigin?: () => void;
  getCurrentChainIdForDomain?: (domain: string) => Hex | string;
  getNetworkConfigurationByChainId?: (
    chainId: Hex,
  ) => NetworkConfiguration | undefined;
}

export interface EthereumChainRequest {
  params?: unknown;
  /** Added to the request by the origin middleware. */
  origin: string;
}

export interface EthereumChainResponse {
  result?: Json;
}

export interface EthereumChainMethodParams {
  req: EthereumChainRequest;
  res: EthereumChainResponse;
  requestUserApproval: RequestUserApproval;
  analytics?: Record<string, unknown>;
  hooks: EthereumChainHooks;
}
