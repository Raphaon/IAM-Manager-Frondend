import { KeyValueMap } from './common.model';

export type NodeType = 'organization' | 'branch' | 'subbranch' | 'department' | 'team';

export interface Node {
  _id: string;
  name: string;
  type: NodeType;
  parentId: string | null;
  ancestors: string[];
  path: string;
  isActive: boolean;
  metadata: KeyValueMap;
  createdAt: string;
  updatedAt: string;
}

export interface NodeTreeItem {
  _id: string;
  name: string;
  type: NodeType;
  parentId: string | null;
  path: string;
  isActive: boolean;
  metadata?: KeyValueMap;
  children?: NodeTreeItem[];
}