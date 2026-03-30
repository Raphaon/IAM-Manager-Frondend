import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-status-chip',
  standalone: true,
  imports: [MatChipsModule],
  template: `
    <mat-chip [class.success]="color === 'success'" [class.warn]="color === 'warn'" [class.info]="color === 'info'">
      {{ label }}
    </mat-chip>
  `,
  styles: [`
    .success {
      background: #dcfce7 !important;
      color: #166534 !important;
    }

    .warn {
      background: #fee2e2 !important;
      color: #991b1b !important;
    }

    .info {
      background: #dbeafe !important;
      color: #1d4ed8 !important;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatusChipComponent {
  @Input({ required: true }) label!: string;
  @Input() color: 'success' | 'warn' | 'info' = 'info';
}