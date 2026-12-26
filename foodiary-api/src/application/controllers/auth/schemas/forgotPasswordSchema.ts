import z from 'zod';

export const forgotPasswordSchema = z.object({
  email: z.email({
    error: issue => issue.input ? 'Invalid email' : '"email" is required',
  }),
});

export type ForgotPasswordBody = z.infer<typeof forgotPasswordSchema>
