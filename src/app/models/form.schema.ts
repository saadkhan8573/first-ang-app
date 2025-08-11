// user-form.schema.ts
import { z } from 'zod';

export const userFormSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters'),
  email: z
    .string()
    .email('Please enter a valid email')
    .min(1, 'Email is required'),
  age: z
    .number()
    .min(18, 'Must be at least 18 years old')
    .max(120, 'Age seems invalid'),
  terms: z.boolean().refine((val) => val === true, 'You must accept the terms'),
});

export type UserForm = z.infer<typeof userFormSchema>;
