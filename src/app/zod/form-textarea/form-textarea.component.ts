// textarea.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup } from '@angular/forms';

@Component({
  selector: 'zod-app-textarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="form-group" [formGroup]="formGroup">
      <label [for]="id">{{ label }}</label>
      <textarea
        [id]="id"
        [formControlName]="controlName"
        [placeholder]="placeholder"
        [class.invalid]="hasError"
        (blur)="markAsTouched()"
      ></textarea>
    </div>
  `,
  styles: [
    `
      .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
      }

      label {
        color: #34495e;
        font-weight: 600;
        font-size: 0.9rem;
      }

      textarea {
        padding: 0.8rem;
        border: 2px solid #ddd;
        border-radius: 8px;
        font-size: 1rem;
        transition: all 0.3s ease;
        min-height: 100px;
        resize: vertical;
      }

      textarea:focus {
        outline: none;
        border-color: #3498db;
        box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
      }

      textarea.invalid {
        border-color: #e74c3c;
      }
    `,
  ],
})
export class ZodTextareaComponent {
  @Input({ required: true }) formGroup!: FormGroup;
  @Input({ required: true }) controlName!: string;
  @Input() label: string = '';
  @Input() id: string = '';
  @Input() placeholder: string = '';
  @Input() hasError: boolean = false;

  markAsTouched() {
    this.formGroup.get(this.controlName)?.markAsTouched();
  }
}
