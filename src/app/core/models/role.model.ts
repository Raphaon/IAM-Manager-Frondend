import { Permission } from './permission.model';

export interface Role {
  _id: string;
  name: string;
  description?: string;
  isSystem: boolean;
  permissionIds: string[] | Permission[];
  createdAt: string;
  updatedAt: string;
}