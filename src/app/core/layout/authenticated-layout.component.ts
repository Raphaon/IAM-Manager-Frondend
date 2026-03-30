import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BreakpointObserver } from '@angular/cdk/layout';
import { map, shareReplay } from 'rxjs/operators';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { AuthFacade } from '../auth/auth.facade';
import { NavItem } from './navigation.model';

@Component({
  selector: 'app-authenticated-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    MatChipsModule
  ],
  template: `
    <mat-sidenav-container class="layout-container">
      <mat-sidenav
        #drawer
        [mode]="(isHandset$ | async) ? 'over' : 'side'"
        [opened]="!(isHandset$ | async)"
        class="layout-sidenav"
      >
        <div class="brand">
          <div class="brand-badge">IAM</div>
          <div class="brand-title">GIA Manager</div>
          <div class="brand-subtitle">Admin Console</div>
        </div>

        <mat-divider />

        <mat-nav-list>
          @for (item of visibleNavItems(); track item.route) {
            <a
              mat-list-item
              [routerLink]="item.route"
              routerLinkActive="active-link"
              [routerLinkActiveOptions]="{ exact: item.route === '/dashboard' }"
            >
              <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
              <span matListItemTitle>{{ item.label }}</span>
            </a>
          }
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar class="topbar">
          <button
            type="button"
            mat-icon-button
            class="mobile-only"
            (click)="drawer.toggle()"
            aria-label="Ouvrir le menu"
          >
            <mat-icon>menu</mat-icon>
          </button>

          <span class="page-title">Administration IAM</span>
          <span class="spacer"></span>

          @if (currentUser(); as user) {
            <mat-chip-set>
              <mat-chip [highlighted]="true">
                {{ user.systemRole === 'admin' ? 'Admin global' : 'User' }}
              </mat-chip>
            </mat-chip-set>

            <button mat-button [matMenuTriggerFor]="userMenu">
              <mat-icon>account_circle</mat-icon>
              {{ user.firstName || user.email }}
            </button>

            <mat-menu #userMenu="matMenu">
              <button mat-menu-item disabled>
                <mat-icon>mail</mat-icon>
                <span>{{ user.email }}</span>
              </button>
              <button mat-menu-item (click)="goToDashboard()">
                <mat-icon>dashboard</mat-icon>
                <span>Dashboard</span>
              </button>
              <button mat-menu-item (click)="logout()">
                <mat-icon>logout</mat-icon>
                <span>Déconnexion</span>
              </button>
            </mat-menu>
          }
        </mat-toolbar>

        <main class="content">
          <router-outlet />
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .layout-container {
      height: 100vh;
      background: var(--app-bg);
    }

    .layout-sidenav {
      width: 280px;
      border-right: 1px solid var(--app-border);
      background: #fff;
    }

    .brand {
      padding: 24px 16px 20px;
    }

    .brand-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 48px;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(234, 88, 12, 0.12);
      color: #c2410c;
      font-size: 12px;
      font-weight: 800;
      margin-bottom: 12px;
    }

    .brand-title {
      font-size: 22px;
      font-weight: 800;
      color: var(--app-text);
    }

    .brand-subtitle {
      font-size: 13px;
      color: var(--app-text-muted);
      margin-top: 4px;
    }

    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      gap: 12px;
      background: rgba(255, 255, 255, 0.92);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--app-border);
    }

    .page-title {
      font-weight: 700;
      color: var(--app-text);
    }

    .spacer {
      flex: 1;
    }

    .content {
      padding: 24px;
    }

    .mobile-only {
      display: none;
    }

    .active-link {
      background: rgba(234, 88, 12, 0.08);
      border-radius: 12px;
    }

    @media (max-width: 959px) {
      .mobile-only {
        display: inline-flex;
      }

      .content {
        padding: 16px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuthenticatedLayoutComponent {
  private readonly authFacade = inject(AuthFacade);
  private readonly router = inject(Router);
  private readonly breakpointObserver = inject(BreakpointObserver);

  protected readonly currentUser = this.authFacade.currentUser;

  protected readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'Users', icon: 'group', route: '/users', adminOnly: true },
    { label: 'Nodes', icon: 'account_tree', route: '/nodes' },
    { label: 'Roles', icon: 'security', route: '/roles', adminOnly: true },
    { label: 'Resources', icon: 'inventory_2', route: '/resources', adminOnly: true },
    { label: 'Permissions', icon: 'vpn_key', route: '/permissions', adminOnly: true },
    { label: 'Memberships', icon: 'badge', route: '/memberships', adminOnly: true },
    { label: 'Policies', icon: 'gavel', route: '/policies', adminOnly: true },
    { label: 'Audit Logs', icon: 'history', route: '/audit', adminOnly: true },
    { label: 'Debug IAM', icon: 'bug_report', route: '/iam-debug', adminOnly: true }
  ];

  protected readonly visibleNavItems = computed(() => {
    const isAdmin = this.authFacade.isAdmin();
    return this.navItems.filter((item) => !item.adminOnly || isAdmin);
  });

  protected readonly isHandset$ = this.breakpointObserver.observe('(max-width: 959px)').pipe(
    map((state) => state.matches),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.authFacade.logout(true);
  }
}