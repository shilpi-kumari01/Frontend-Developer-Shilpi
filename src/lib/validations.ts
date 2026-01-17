import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const productSchema = z.object({
  sku: z.string()
    .min(3, 'SKU must be at least 3 characters')
    .regex(/^[A-Z0-9-]+$/, 'SKU must contain only uppercase letters, numbers, and hyphens'),
  name: z.string().min(2, 'Product name must be at least 2 characters'),
  category: z.string().min(1, 'Category is required'),
  quantity: z.number()
    .min(0, 'Quantity cannot be negative')
    .int('Quantity must be a whole number'),
  price: z.number()
    .min(0.01, 'Price must be greater than 0')
    .max(1000000, 'Price seems unrealistic'),
  unit: z.string().min(1, 'Unit is required'),
  supplier: z.string().min(2, 'Supplier name must be at least 2 characters'),
  imageUrl: z.string()
    .url('Must be a valid URL')
    .optional()
    .or(z.literal('')),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type ProductFormData = z.infer<typeof productSchema>;
