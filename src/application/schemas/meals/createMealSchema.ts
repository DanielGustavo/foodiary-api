import { megabytesToBytes } from '@shared/utils/megabytesToBytes';
import z from 'zod';

export const createMealSchema = z.object({
  file: z.object({
    size: z.number().max(megabytesToBytes(10)).min(0),
    type: z.enum(['image/jpeg', 'audio/m4a']),
  }),
});

export type CreateMealSchema = z.infer<typeof createMealSchema>;
