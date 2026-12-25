import z from 'zod';

export const signUpSchema = z.object({
  account: z.object({
    email: z.email({
      error: issue => issue.input ? 'Invalid email' : '"email" is required',
    }),
    password: z.string().min(8, '"password" should be at least 8 characters long'),
  }),
});

export type SignUpBody = z.infer<typeof signUpSchema>
