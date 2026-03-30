import { KeyValueMap } from './common.model';

export type PolicyEffect = 'allow' | 'deny';
export type PolicyScope = 'global' | 'node' | 'descendants' | 'self';

export interface PolicyAppliesTo {
  roleIds?: string[];
  userIds?: string[];
  nodeIds?: string[];
}

export interface Policy {
  _id: string;
  name: string;
  description?: string;
  effect: PolicyEffect;
  resource: string;
  action: string;
  scope: PolicyScope;
  appliesTo: PolicyAppliesTo;
  conditions: KeyValueMap;
  isActive: boolean;
  priority: number;
  createdAt: string;
  updatedAt: string;
}