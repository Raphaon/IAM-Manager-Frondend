import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTreeModule } from '@angular/material/tree';
import { MatButtonModule } from '@angular/material/button';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { NodesApiService } from '../nodes-api.service';
import { NodeTreeItem } from '../../../core/models/node.model';

@Component({
  selector: 'app-nodes-tree-page',
  standalone: true,
  imports: [
    CommonModule,
    MatTreeModule,
    MatButtonModule,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent
  ],
  templateUrl: './nodes-tree.page.html',
  styleUrl: './nodes-tree.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NodesTreePageComponent {
  private readonly api = inject(NodesApiService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly treeData = signal<NodeTreeItem[]>([]);

  protected readonly childrenAccessor = (node: NodeTreeItem) => node.children ?? [];
  protected readonly hasChild = (_: number, node: NodeTreeItem) => !!node.children?.length;

  constructor() {
    this.api.getNodeTree().subscribe({
      next: (data) => {
        this.treeData.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  protected openNode(node: NodeTreeItem): void {
    this.router.navigate(['/nodes', node._id]);
  }
}