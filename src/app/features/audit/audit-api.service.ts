import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { AuditLog } from '../../core/models/audit-log.model';
import { PaginatedResponse } from '../../core/models/common.model';
import { ApiUrlService } from '../../core/services/api-url.service';

@Injectable({
  providedIn: 'root'
})
export class AuditApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getAuditLogs(page: number, limit: number) {
    const params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    return this.http.get<PaginatedResponse<AuditLog>>(
      this.apiUrl.build(API_ENDPOINTS.audit.base),
      { params }
    );
  }
}