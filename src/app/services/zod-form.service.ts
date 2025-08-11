import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, AbstractControl } from '@angular/forms';
import { z } from 'zod';

@Injectable({
  providedIn: 'root',
})
export class ZodFormService {
  constructor(private fb: FormBuilder) {}

  // Create a form group based on a Zod schema
  createForm<T extends z.ZodType>(
    schema: T
  ): {
    form: FormGroup;
    validate: () => {
      success: boolean;
      data?: z.infer<T>;
      errors?: Record<string, string>;
    };
  } {
    const formGroup = this.fb.group({});

    // Helper to add schema fields to form
    const addSchemaToForm = (schema: any) => {
      if (schema.shape) {
        Object.entries(schema.shape).forEach(
          ([key, fieldSchema]: [string, any]) => {
            formGroup.addControl(key, this.fb.control(''));
          }
        );
      }
    };

    // Add fields from the schema
    addSchemaToForm(schema);

    // Create validation function
    const validate = () => {
      const result = schema.safeParse(formGroup.value);

      if (result.success) {
        return { success: true, data: result.data };
      } else {
        const errors: Record<string, string> = {};

        // Format errors for each field
        result.error.errors.forEach((err) => {
          const path = err.path.join('.');
          errors[path] = err.message;

          // Set the error on the form control for display
          const control = formGroup.get(path);
          if (control) {
            control.setErrors({ zodError: err.message });
          }
        });

        return { success: false, errors };
      }
    };

    return { form: formGroup, validate };
  }

  // Get error message for a control
  getErrorMessage(control: AbstractControl | null): string | null {
    if (!control || !control.errors || !control.touched) {
      return null;
    }

    if (control.errors['zodError']) {
      return control.errors['zodError'];
    }

    return 'This field has an error';
  }
}
