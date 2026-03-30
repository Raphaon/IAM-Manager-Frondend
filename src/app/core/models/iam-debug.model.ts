import { KeyValueMap } from './common.model';

export interface DebugAccessRequest {
  userId: string;
  systemRole: 'admin' | 'user';
  action: string;
  resource: string;
  nodeId?: string;
  resourceData?: KeyValueMap;
}

export interface DebugAccessResponse {
  finalDecision?: boolean;
  decision?: string;
  memberships?: unknown[];
  permissionChecks?: unknown[];
  applicablePolicies?: unknown[];
  matchedPolicies?: unknown[];
  reasons?: unknown[];
  raw?: unknown;
  [key: string]: unknown;
}