export type ResourceAction = 'create' | 'read' | 'update' | 'delete' | 'approve';

export interface Resource {
  _id: string;
  name: string;
  description?: string;
  allowedActions: ResourceAction[];
  allowedFields: string[];
  createdAt: string;
  updatedAt: string;
}