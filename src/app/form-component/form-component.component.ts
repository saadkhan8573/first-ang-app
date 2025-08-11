// contact-form.component.ts
import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InputComponent } from '../text-input/text-input.component';
import { TextareaComponent } from '../text-area/text-area.component';
import { ErrorMessageComponent } from '../input-error/input-error.component';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputComponent,
    TextareaComponent,
    ErrorMessageComponent,
  ],
  template: `
    <div class="form-container">
      <form
        [formGroup]="contactForm"
        (ngSubmit)="onSubmit()"
        class="contact-form"
      >
        <h2>Contact Us</h2>

        <app-input
          [formGroup]="contactForm"
          controlName="name"
          label="Full Name"
          id="name"
          placeholder="Enter your full name"
        ></app-input>
        <app-error-message
          [control]="contactForm.get('name')!"
          requiredMessage="Name is required"
          minLengthMessage="Minimum 3 characters required"
        ></app-error-message>

        <app-input
          [formGroup]="contactForm"
          controlName="email"
          label="Email"
          type="email"
          id="email"
          placeholder="Enter your email"
        ></app-input>
        <app-error-message
          [control]="contactForm.get('email')!"
          requiredMessage="Email is required"
          emailMessage="Invalid email format"
        ></app-error-message>

        <app-textarea
          [formGroup]="contactForm"
          controlName="message"
          label="Message"
          id="message"
          placeholder="Your message here"
        ></app-textarea>
        <app-error-message
          [control]="contactForm.get('message')!"
          requiredMessage="Message is required"
          minLengthMessage="Minimum 10 characters required"
        ></app-error-message>

        <div class="submit-section">
          @if (submitError) {
          <div class="error-message">{{ submitError }}</div>
          }
          <button type="submit">
            {{ isSubmitting ? 'Submitting...' : 'Submit' }}
          </button>
        </div>
      </form>
    </div>
  `,
  styles: [
    `
      .form-container {
        max-width: 500px;
        margin: 2rem auto;
        padding: 2rem;
        background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
        border-radius: 15px;
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
      }

      .contact-form {
        display: flex;
        flex-direction: column;
      }

      h2 {
        text-align: center;
        color: #2c3e50;
        margin-bottom: 2rem;
        font-family: 'Arial', sans-serif;
      }

      .submit-section {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
      }

      .error-message {
        color: #e74c3c;
        text-align: center;
        font-size: 0.9rem;
      }

      button {
        padding: 0.8rem 2rem;
        background: #3498db;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-weight: 600;
        width: 200px;
      }

      button:hover:not(:disabled) {
        background: #2980b9;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(52, 152, 219, 0.4);
      }

      button:disabled {
        background: #bdc3c7;
        cursor: not-allowed;
        opacity: 0.7;
      }
    `,
  ],
})
export class ContactFormComponent {
  contactForm: FormGroup;
  submitError: string = '';
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  onSubmit() {
    this.submitError = '';
    this.isSubmitting = true;

    this.contactForm.markAllAsTouched();

    if (this.contactForm.invalid) {
      this.submitError = 'Please fix the errors above before submitting.';
      this.isSubmitting = false;
      return;
    }

    setTimeout(() => {
      console.log('Form Submitted!', this.contactForm.value);
      this.contactForm.reset();
      this.isSubmitting = false;
    }, 1000);
  }
}
