import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Membership, MembershipStatus } from '../../core/models/membership.model';
import { Node } from '../../core/models/node.model';
import { Role } from '../../core/models/role.model';
import { User } from '../../core/models/user.model';
import { ApiUrlService } from '../../core/services/api-url.service';

export interface CreateMembershipRequest {
  userId: string;
  nodeId: string;
  roleId: string;
  status: MembershipStatus;
  inheritsToDescendants: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class MembershipsApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getMemberships() {
    return this.http.get<Membership[]>(this.apiUrl.build(API_ENDPOINTS.memberships.base));
  }

  getMembership(id: string) {
    return this.http.get<Membership>(this.apiUrl.build(API_ENDPOINTS.memberships.detail(id)));
  }

  createMembership(payload: CreateMembershipRequest) {
    return this.http.post<Membership>(this.apiUrl.build(API_ENDPOINTS.memberships.base), payload);
  }

  getUsers() {
    return this.http.get<User[]>(this.apiUrl.build(API_ENDPOINTS.users.base));
  }

  getNodes() {
    return this.http.get<Node[]>(this.apiUrl.build(API_ENDPOINTS.nodes.base));
  }

  getRoles() {
    return this.http.get<Role[]>(this.apiUrl.build(API_ENDPOINTS.roles.base));
  }

  getCreateVm() {
    return forkJoin({
      users: this.getUsers(),
      nodes: this.getNodes(),
      roles: this.getRoles()
    });
  }

  getDetailVm(id: string) {
    return forkJoin({
      membership: this.getMembership(id),
      users: this.getUsers(),
      nodes: this.getNodes(),
      roles: this.getRoles()
    });
  }
}