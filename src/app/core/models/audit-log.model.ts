import { User } from './user.model';
import { Node } from './node.model';
import { KeyValueMap } from './common.model';

export type AuditResult = 'success' | 'denied' | 'error';

export interface AuditLog {
  _id: string;
  userId: string | User | null;
  action: string;
  resource: string;
  resourceId: string | null;
  nodeId: string | Node | null;
  result: AuditResult;
  metadata: KeyValueMap;
  createdAt: string;
  updatedAt: string;
}