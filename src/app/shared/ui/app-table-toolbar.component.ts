import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-table-toolbar',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <div class="toolbar">
      <div class="toolbar-left">
        @if (title) {
          <div class="toolbar-title">{{ title }}</div>
        }
        @if (subtitle) {
          <div class="toolbar-subtitle">{{ subtitle }}</div>
        }
      </div>

      <div class="toolbar-actions">
        <ng-content />
        @if (showRefresh) {
          <button mat-stroked-button type="button" (click)="refresh.emit()">
            <mat-icon>refresh</mat-icon>
            Rafraîchir
          </button>
        }
      </div>
    </div>
  `,
  styles: [`
    .toolbar {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 16px;
    }

    .toolbar-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--app-text);
    }

    .toolbar-subtitle {
      font-size: 13px;
      color: var(--app-text-muted);
      margin-top: 4px;
    }

    .toolbar-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 768px) {
      .toolbar {
        flex-direction: column;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppTableToolbarComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() showRefresh = false;

  @Output() refresh = new EventEmitter<void>();
}