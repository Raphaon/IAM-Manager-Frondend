import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { AppLoadingStateComponent } from '../../../shared/ui/app-loading-state.component';
import { AppEmptyStateComponent } from '../../../shared/ui/app-empty-state.component';
import { StatusChipComponent } from '../../../shared/ui/status-chip.component';
import { UsersApiService } from '../users-api.service';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { User } from '../../../core/models/user.model';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-users-list-page',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AppPageHeaderComponent,
    AppLoadingStateComponent,
    AppEmptyStateComponent,
    StatusChipComponent,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatSlideToggleModule
  ],
  templateUrl: './users-list.page.html',
  styleUrl: './users-list.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListPageComponent {
  private readonly api = inject(UsersApiService);
  private readonly snackbar = inject(SnackbarService);

  protected readonly loading = signal(true);
  protected readonly users = signal<User[]>([]);
  protected readonly displayedColumns = ['email', 'name', 'status', 'role', 'createdAt', 'actions'];

  protected readonly hasData = computed(() => this.users().length > 0);

  constructor() {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.api.getUsers().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  protected toggleStatus(user: User, checked: boolean): void {
    this.api.updateUserStatus(user._id, checked).subscribe({
      next: (updatedUser) => {
        this.users.update((list) =>
          list.map((item) => (item._id === updatedUser._id ? updatedUser : item))
        );
        this.snackbar.success('Statut utilisateur mis à jour.');
      }
    });
  }

  protected fullName(user: User): string {
    return [user.firstName, user.lastName].filter(Boolean).join(' ') || '—';
  }
}