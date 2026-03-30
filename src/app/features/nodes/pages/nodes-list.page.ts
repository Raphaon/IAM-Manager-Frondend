import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { AuthFacade } from '../../../core/auth/auth.facade';
import { NodesApiService } from '../nodes-api.service';
import { Node } from '../../../core/models/node.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-nodes-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './nodes-list.page.html',
  styleUrl: './nodes-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NodesListPageComponent {
  private readonly api = inject(NodesApiService);
  private readonly authFacade = inject(AuthFacade);

  protected readonly loading = signal(true);
  protected readonly nodes = signal<Node[]>([]);
  protected readonly displayedColumns = ['name', 'type', 'path', 'parentId', 'status', 'actions'];
  protected readonly isAdmin = this.authFacade.isAdmin;
  protected readonly hasData = computed(() => this.nodes().length > 0);

  constructor() {
    this.api.getNodes().subscribe({
      next: (nodes) => {
        this.nodes.set(nodes);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}