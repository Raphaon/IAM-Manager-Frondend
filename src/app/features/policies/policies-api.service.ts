import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Policy, PolicyEffect, PolicyScope } from '../../core/models/policy.model';
import { Role } from '../../core/models/role.model';
import { User } from '../../core/models/user.model';
import { Node } from '../../core/models/node.model';
import { ApiUrlService } from '../../core/services/api-url.service';

export interface CreatePolicyRequest {
  name: string;
  description?: string;
  effect: PolicyEffect;
  resource: string;
  action: string;
  scope: PolicyScope;
  appliesTo: {
    roleIds?: string[];
    userIds?: string[];
    nodeIds?: string[];
  };
  conditions: Record<string, unknown>;
  isActive: boolean;
  priority: number;
}

@Injectable({
  providedIn: 'root'
})
export class PoliciesApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getPolicies() {
    return this.http.get<Policy[]>(this.apiUrl.build(API_ENDPOINTS.policies.base));
  }

  getPolicy(id: string) {
    return this.http.get<Policy>(this.apiUrl.build(API_ENDPOINTS.policies.detail(id)));
  }

  createPolicy(payload: CreatePolicyRequest) {
    return this.http.post<Policy>(this.apiUrl.build(API_ENDPOINTS.policies.base), payload);
  }

  getRoles() {
    return this.http.get<Role[]>(this.apiUrl.build(API_ENDPOINTS.roles.base));
  }

  getUsers() {
    return this.http.get<User[]>(this.apiUrl.build(API_ENDPOINTS.users.base));
  }

  getNodes() {
    return this.http.get<Node[]>(this.apiUrl.build(API_ENDPOINTS.nodes.base));
  }

  getCreateVm() {
    return forkJoin({
      roles: this.getRoles(),
      users: this.getUsers(),
      nodes: this.getNodes()
    });
  }
}