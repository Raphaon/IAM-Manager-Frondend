import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="empty-state">
      <mat-icon>{{ icon }}</mat-icon>
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
  `,
  styles: [`
    .empty-state {
      min-height: 220px;
      display: grid;
      place-items: center;
      text-align: center;
      gap: 8px;
      padding: 24px;
      color: #6b7280;
      border: 1px dashed rgba(0,0,0,0.12);
      border-radius: 16px;
      background: #fff;
    }

    mat-icon {
      font-size: 40px;
      width: 40px;
      height: 40px;
    }

    h3, p {
      margin: 0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppEmptyStateComponent {
  @Input() icon = 'inbox';
  @Input() title = 'Aucune donnée';
  @Input() description = 'Aucun élément à afficher.';
}