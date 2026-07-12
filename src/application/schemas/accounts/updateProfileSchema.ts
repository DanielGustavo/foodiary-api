import { Profile } from '@application/entities/Profile';
import z from 'zod';

export const updateProfileSchema = z.object({
  profile: z.object({
    name: z.string().min(2),
    gender: z.enum(Profile.Gender),
    birthDate: z.iso.date().transform((date) => new Date(date)),
    weight: z.number(),
    height: z.number(),
  }),
});

export type UpdateProfileSchema = z.infer<typeof updateProfileSchema>;
