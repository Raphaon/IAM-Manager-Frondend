import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Permission } from '../../core/models/permission.model';
import { Role } from '../../core/models/role.model';
import { ApiUrlService } from '../../core/services/api-url.service';

export interface CreateRoleRequest {
  name: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class RolesApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getRoles() {
    return this.http.get<Role[]>(this.apiUrl.build(API_ENDPOINTS.roles.base));
  }

  createRole(payload: CreateRoleRequest) {
    return this.http.post<Role>(this.apiUrl.build(API_ENDPOINTS.roles.base), payload);
  }

  getRolePermissions(roleId: string) {
    return this.http.get<Permission[]>(this.apiUrl.build(API_ENDPOINTS.roles.permissions(roleId)));
  }

  assignPermission(roleId: string, permissionId: string) {
    return this.http.post(
      this.apiUrl.build(API_ENDPOINTS.roles.addPermission(roleId, permissionId)),
      {}
    );
  }

  getPermissionsCatalog() {
    return this.http.get<Permission[]>(this.apiUrl.build(API_ENDPOINTS.permissions.base));
  }

  getRoleDetailVm(roleId: string) {
    return forkJoin({
      roles: this.getRoles(),
      rolePermissions: this.getRolePermissions(roleId),
      allPermissions: this.getPermissionsCatalog()
    });
  }
}