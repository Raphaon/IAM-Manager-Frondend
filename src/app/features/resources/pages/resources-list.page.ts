import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { ResourcesApiService } from '../resources-api.service';
import { Resource } from '../../../core/models/resource.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-resources-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    MatCardModule,
    MatButtonModule,
    MatTableModule,
    MatChipsModule
  ],
  templateUrl: './resources-list.page.html',
  styleUrl: './resources-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ResourcesListPageComponent {
  private readonly api = inject(ResourcesApiService);

  protected readonly loading = signal(true);
  protected readonly resources = signal<Resource[]>([]);
  protected readonly displayedColumns = ['name', 'description', 'allowedActions', 'allowedFields', 'createdAt'];
  protected readonly hasData = computed(() => this.resources().length > 0);

  constructor() {
    this.api.getResources().subscribe({
      next: (resources) => {
        this.resources.set(resources);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }
}