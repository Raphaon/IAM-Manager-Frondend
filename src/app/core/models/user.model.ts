import { SystemRole } from './auth.model';

export interface User {
  _id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  isActive: boolean;
  isVerified: boolean;
  lastLoginAt?: string | null;
  systemRole: SystemRole;
  createdAt: string;
  updatedAt: string;
}