import { User } from './user.model';
import { Node } from './node.model';
import { Role } from './role.model';

export type MembershipStatus = 'active' | 'inactive';

export interface Membership {
  _id: string;
  userId: string | User;
  nodeId: string | Node;
  roleId: string | Role;
  status: MembershipStatus;
  inheritsToDescendants: boolean;
  createdAt: string;
  updatedAt: string;
}