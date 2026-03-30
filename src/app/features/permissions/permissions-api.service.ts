import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Permission } from '../../core/models/permission.model';
import { Resource, ResourceAction } from '../../core/models/resource.model';
import { ApiUrlService } from '../../core/services/api-url.service';

export interface CreatePermissionRequest {
  resourceId: string;
  action: ResourceAction;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PermissionsApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getPermissions() {
    return this.http.get<Permission[]>(this.apiUrl.build(API_ENDPOINTS.permissions.base));
  }

  getResources() {
    return this.http.get<Resource[]>(this.apiUrl.build(API_ENDPOINTS.resources.base));
  }

  createPermission(payload: CreatePermissionRequest) {
    return this.http.post<Permission>(this.apiUrl.build(API_ENDPOINTS.permissions.base), payload);
  }

  getCreateVm() {
    return forkJoin({
      resources: this.getResources(),
      permissions: this.getPermissions()
    });
  }
}