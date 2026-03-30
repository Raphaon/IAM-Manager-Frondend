import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-section-card',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card class="section-card">
      @if (title || subtitle) {
        <mat-card-header>
          @if (title) {
            <mat-card-title>{{ title }}</mat-card-title>
          }
          @if (subtitle) {
            <mat-card-subtitle>{{ subtitle }}</mat-card-subtitle>
          }
        </mat-card-header>
      }

      <mat-card-content>
        <ng-content />
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .section-card {
      overflow: hidden;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppSectionCardComponent {
  @Input() title = '';
  @Input() subtitle = '';
}