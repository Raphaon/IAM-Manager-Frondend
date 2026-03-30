import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { forkJoin } from 'rxjs';
import { API_ENDPOINTS } from '../../core/constants/api-endpoints';
import { Membership } from '../../core/models/membership.model';
import { Node, NodeTreeItem, NodeType } from '../../core/models/node.model';
import { ApiUrlService } from '../../core/services/api-url.service';

export interface CreateNodeRequest {
  name: string;
  type: NodeType;
  parentId?: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class NodesApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(ApiUrlService);

  getNodes() {
    return this.http.get<Node[]>(this.apiUrl.build(API_ENDPOINTS.nodes.base));
  }

  getNode(id: string) {
    return this.http.get<Node>(this.apiUrl.build(API_ENDPOINTS.nodes.detail(id)));
  }

  getNodeTree() {
    return this.http.get<NodeTreeItem[]>(this.apiUrl.build(API_ENDPOINTS.nodes.tree));
  }

  createNode(payload: CreateNodeRequest) {
    return this.http.post<Node>(this.apiUrl.build(API_ENDPOINTS.nodes.base), payload);
  }

  getMembershipsByNode(nodeId: string) {
    return this.http.get<Membership[]>(this.apiUrl.build(API_ENDPOINTS.memberships.byNode(nodeId)));
  }

  getNodeDetailWithMemberships(nodeId: string) {
    return forkJoin({
      node: this.getNode(nodeId),
      memberships: this.getMembershipsByNode(nodeId)
    });
  }
}