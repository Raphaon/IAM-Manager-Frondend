import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { AuditLog } from '../../core/models/audit-log.model';
import { Membership } from '../../core/models/membership.model';
import { Node } from '../../core/models/node.model';
import { Permission } from '../../core/models/permission.model';
import { Policy } from '../../core/models/policy.model';
import { Resource } from '../../core/models/resource.model';
import { Role } from '../../core/models/role.model';
import { User } from '../../core/models/user.model';
import { PaginatedResponse } from '../../core/models/common.model';
import { ApiUrlService } from '../../core/services/api-url.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getSummary() {
    const auditParams = new HttpParams().set('page', 1).set('limit', 5);

    return forkJoin({
      users: this.http.get<User[]>(this.apiUrl.build(API_ENDPOINTS.users.base)),
      nodes: this.http.get<Node[]>(this.apiUrl.build(API_ENDPOINTS.nodes.base)),
      roles: this.http.get<Role[]>(this.apiUrl.build(API_ENDPOINTS.roles.base)),
      resources: this.http.get<Resource[]>(this.apiUrl.build(API_ENDPOINTS.resources.base)),
      permissions: this.http.get<Permission[]>(this.apiUrl.build(API_ENDPOINTS.permissions.base)),
      memberships: this.http.get<Membership[]>(this.apiUrl.build(API_ENDPOINTS.memberships.base)),
      policies: this.http.get<Policy[]>(this.apiUrl.build(API_ENDPOINTS.policies.base)),
      latestAudits: this.http.get<PaginatedResponse<AuditLog>>(
        this.apiUrl.build(API_ENDPOINTS.audit.base),
        { params: auditParams }
      )
    });
  }
}