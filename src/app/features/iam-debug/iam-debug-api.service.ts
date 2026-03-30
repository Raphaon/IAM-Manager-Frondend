import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { DebugAccessRequest, DebugAccessResponse } from '../../core/models/iam-debug.model';
import { Node } from '../../core/models/node.model';
import { User } from '../../core/models/user.model';
import { ApiUrlService } from '../../core/services/api-url.service';

@Injectable({
  providedIn: 'root'
})
export class IamDebugApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  debugAccess(payload: DebugAccessRequest) {
    return this.http.post<DebugAccessResponse>(
      this.apiUrl.build(API_ENDPOINTS.iamDebug.access),
      payload
    );
  }

  getUsers() {
    return this.http.get<User[]>(this.apiUrl.build(API_ENDPOINTS.users.base));
  }

  getNodes() {
    return this.http.get<Node[]>(this.apiUrl.build(API_ENDPOINTS.nodes.base));
  }

  getVm() {
    return forkJoin({
      users: this.getUsers(),
      nodes: this.getNodes()
    });
  }
}