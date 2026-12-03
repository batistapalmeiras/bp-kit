// Libs
import { z } from 'zod';
// Local
import { text } from '../../../text';

export const loginSchema = z.object({
  email: z.string().email(text.validation.emailInvalid),
  password: z.string().min(1, 'Senha obrigatória'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
