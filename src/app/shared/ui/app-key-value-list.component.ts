import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface KeyValueItem {
  label: string;
  value: string;
}

@Component({
  selector: 'app-key-value-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="kv-list">
      @for (item of items; track item.label) {
        <div class="kv-row">
          <div class="kv-label">{{ item.label }}</div>
          <div class="kv-value">{{ item.value || '—' }}</div>
        </div>
      }
    </div>
  `,
  styles: [`
    .kv-list {
      display: grid;
      gap: 12px;
    }

    .kv-row {
      display: grid;
      grid-template-columns: 180px minmax(0, 1fr);
      gap: 12px;
      align-items: start;
    }

    .kv-label {
      color: var(--app-text-muted);
      font-weight: 600;
    }

    .kv-value {
      color: var(--app-text);
      word-break: break-word;
    }

    @media (max-width: 768px) {
      .kv-row {
        grid-template-columns: 1fr;
        gap: 4px;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppKeyValueListComponent {
  @Input({ required: true }) items: KeyValueItem[] = [];
}