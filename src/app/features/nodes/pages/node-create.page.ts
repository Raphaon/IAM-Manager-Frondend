import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AppPageHeaderComponent } from '../../../shared/ui/app-page-header.component';
import { NodesApiService } from '../nodes-api.service';
import { NodeType } from '../../../core/models/node.model';
import { SnackbarService } from '../../../core/services/snackbar.service';
import { getControlErrorMessage } from '../../../shared/utils/form-error.util';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-node-create-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AppPageHeaderComponent,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './node-create.page.html',
  styleUrl: './node-create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NodeCreatePageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(NodesApiService);
  private readonly router = inject(Router);
  private readonly snackbar = inject(SnackbarService);

  protected readonly submitting = signal(false);

  protected readonly nodeTypes: NodeType[] = [
    'organization',
    'branch',
    'subbranch',
    'department',
    'team'
  ];

  protected readonly form = this.fb.group({
    name: this.fb.nonNullable.control('', [Validators.required, Validators.maxLength(150)]),
    type: this.fb.nonNullable.control<NodeType>('organization', [Validators.required]),
    parentId: this.fb.control<string | null>(null)
  });

  protected getError(controlName: 'name' | 'type' | 'parentId'): string {
    return getControlErrorMessage(this.form.get(controlName));
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    this.submitting.set(true);

    this.api.createNode({
      name: raw.name,
      type: raw.type,
      parentId: raw.parentId || undefined
    }).subscribe({
      next: (node) => {
        this.snackbar.success('Node créé avec succès.');
        this.router.navigate(['/nodes', node._id]);
      },
      error: () => {
        this.submitting.set(false);
      },
      complete: () => {
        this.submitting.set(false);
      }
    });
  }
}