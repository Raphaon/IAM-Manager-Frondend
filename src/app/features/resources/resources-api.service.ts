import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Resource, ResourceAction } from '../../core/models/resource.model';
import { ApiUrlService } from '../../core/services/api-url.service';

export interface CreateResourceRequest {
  name: string;
  description?: string;
  allowedActions: ResourceAction[];
  allowedFields: string[];
}

@Injectable({
  providedIn: 'root'
})
export class ResourcesApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getResources() {
    return this.http.get<Resource[]>(this.apiUrl.build(API_ENDPOINTS.resources.base));
  }

  createResource(payload: CreateResourceRequest) {
    return this.http.post<Resource>(this.apiUrl.build(API_ENDPOINTS.resources.base), payload);
  }
}