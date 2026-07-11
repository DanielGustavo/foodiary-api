import { Profile } from '@application/entities/Profile';
import z from 'zod';

export const signUpSchema = z.object({
  account: z.object({
    email: z.email(),
    password: z.string().min(8),
  }),
  profile: z.object({
    name: z.string().min(2),
    gender: z.enum(Profile.Gender),
    birthDate: z.iso.date().transform((date) => new Date(date)),
    weight: z.number(),
    height: z.number(),
    activityLevel: z.enum(Profile.ActivityLevel),
    goal: z.enum(Profile.Goal),
  }),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;
