import { z } from 'zod';

export const quoteStep1Schema = z.object({
  mode: z.enum(['air', 'sea'], { required_error: 'Choose a shipping mode.' }),
  seaMode: z.enum(['FCL', 'LCL']).optional(),
  cargoType: z.string().min(1, 'Describe your cargo type.'),
});

export const quoteStep2Schema = z.object({
  origin: z.string().min(2, 'Origin is required.'),
  destination: z.string().min(2, 'Destination is required.'),
  pickupDate: z.string().min(1, 'Pick a preferred pickup date.'),
  incoterm: z.string().min(1, 'Select an Incoterm.'),
});

export const quoteStep3Schema = z.object({
  weight: z.coerce.number().positive('Weight must be greater than zero.'),
  length: z.coerce.number().nonnegative('Length cannot be negative.'),
  width: z.coerce.number().nonnegative('Width cannot be negative.'),
  height: z.coerce.number().nonnegative('Height cannot be negative.'),
  quantity: z.coerce.number().int().positive('Quantity must be at least 1.'),
  value: z.string().min(1, 'Declared value is required.'),
  specialHandling: z.array(z.string()).default([]),
});

export const quoteStep4Schema = z.object({
  name: z.string().min(2, 'Full name is required.'),
  email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(7, 'Enter a valid phone number.'),
  company: z.string().optional(),
  notes: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Full name is required.'),
  email: z.string().email('Enter a valid email address.'),
  phone: z.string().min(7, 'Enter a valid phone number.'),
  subject: z.string().min(1, 'Choose a subject.'),
  message: z.string().min(10, 'Tell us a bit more (at least 10 characters).'),
});

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, 'Full name is required.'),
    email: z.string().email('Enter a valid email address.'),
    company: z.string().min(1, 'Company name is required.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email('Enter a valid email address.'),
});

export type QuoteStep1 = z.infer<typeof quoteStep1Schema>;
export type QuoteStep2 = z.infer<typeof quoteStep2Schema>;
export type QuoteStep3 = z.infer<typeof quoteStep3Schema>;
export type QuoteStep4 = z.infer<typeof quoteStep4Schema>;
export type ContactForm = z.infer<typeof contactSchema>;
export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterForm = z.infer<typeof registerSchema>;
