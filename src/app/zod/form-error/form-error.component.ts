// error-message.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'zod-app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (errorMessage) {
    <div class="error">
      <span>{{ errorMessage }}</span>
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
export class ZodErrorMessageComponent {
  @Input() errorMessage: string | null = null;
}
