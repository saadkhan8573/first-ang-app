// error-message.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (control.touched && control.invalid) {
    <div class="error">
      @if (control.errors?.['required']) {
      <span>{{ requiredMessage }}</span>
      } @else if (control.errors?.['minlength']) {
      <span>{{ minLengthMessage }}</span>
      } @else if (control.errors?.['email']) {
      <span>{{ emailMessage }}</span>
      }
    </div>
    }
  `,
  styles: [
    `
      .error {
        color: #e74c3c;
        font-size: 0.8rem;
        margin-top: 0.2rem;
      }
    `,
  ],
})
export class ErrorMessageComponent {
  @Input({ required: true }) control!: AbstractControl;
  @Input() requiredMessage: string = 'This field is required';
  @Input() minLengthMessage: string = 'Minimum length not met';
  @Input() emailMessage: string = 'Invalid email format';
}
