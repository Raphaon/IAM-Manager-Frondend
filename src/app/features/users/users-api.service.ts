import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Membership } from '../../core/models/membership.model';
import { User } from '../../core/models/user.model';
import { ApiUrlService } from '../../core/services/api-url.service';

@Injectable({
  providedIn: 'root'
})
export class UsersApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getUsers() {
    return this.http.get<User[]>(this.apiUrl.build(API_ENDPOINTS.users.base));
  }

  getUser(id: string) {
    return this.http.get<User>(this.apiUrl.build(API_ENDPOINTS.users.detail(id)));
  }

  getUserMemberships(userId: string) {
    return this.http.get<Membership[]>(this.apiUrl.build(API_ENDPOINTS.memberships.byUser(userId)));
  }

  getUserDetailWithMemberships(id: string) {
    return forkJoin({
      user: this.getUser(id),
      memberships: this.getUserMemberships(id)
    });
  }

  updateUserStatus(id: string, isActive: boolean) {
    return this.http.patch<User>(
      this.apiUrl.build(API_ENDPOINTS.users.status(id)),
      { isActive }
    );
  }
}