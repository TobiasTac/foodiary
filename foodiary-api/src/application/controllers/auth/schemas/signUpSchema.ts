import { Profile } from '@application/entities/Profile';
import z from 'zod';

export const signUpSchema = z.object({
  account: z.object({
    email: z.email({
      error: issue => issue.input ? 'Invalid email' : '"email" is required',
    }),
    password: z.string().min(8, '"password" should be at least 8 characters long'),
  }),

  profile: z.object({
    name: z.string().min(1, '"name" is required'),
    birthDate: z.iso.date('"birthDate" should be a valid date (YYYY-MM-DD)')
      .transform(date => new Date(date))
      .refine(date => date <= new Date(), '"birthDate" should not be in the future'),
    gender: z.enum(Profile.Gender),
    goal: z.enum(Profile.Goal),
    height: z.number('"height" should be a number')
      .min(50, '"height" should be at least 50 cm')
      .max(300, '"height" should be at most 300 cm'),
    weight: z.number('"weight" should be a number')
      .min(20, '"weight" should be at least 20 kg')
      .max(500, '"weight" should be at most 500 kg'),
    activityLevel: z.enum(Profile.ActivityLevel),
  }),
});

export type SignUpBody = z.infer<typeof signUpSchema>
