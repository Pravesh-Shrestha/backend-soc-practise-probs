import { z } from 'zod';

export const createUserSchema = z.object({
  id: z.string().min(1, 'ID is required'),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Invalid email'),
  name: z.string().min(1, 'Name is required'),
  age: z.number().int().positive().optional().nullable(),
});

export const updateUserSchema = z.object({
  username: z.string().min(3).optional(),
  email: z.string().email().optional(),
  name: z.string().min(1).optional(),
  age: z.number().int().positive().nullable().optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: 'At least one field must be provided for update',
});

export type CreateUserDto = z.infer<typeof createUserSchema>;
export type UpdateUserDto = z.infer<typeof updateUserSchema>;