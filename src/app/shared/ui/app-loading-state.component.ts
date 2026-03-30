import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loading-state',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="loading-state">
      <mat-spinner diameter="40"></mat-spinner>
      <p>{{ message }}</p>
    </div>
  `,
  styles: [`
    .loading-state {
      min-height: 220px;
      display: grid;
      place-items: center;
      gap: 16px;
      color: #6b7280;
      text-align: center;
    }

    p {
      margin: 0;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppLoadingStateComponent {
  @Input() message = 'Chargement...';
}