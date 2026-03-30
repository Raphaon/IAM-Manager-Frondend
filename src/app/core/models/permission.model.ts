import { Resource, ResourceAction } from './resource.model';

export interface Permission {
  _id: string;
  resourceId: string | Resource;
  action: ResourceAction;
  key: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}