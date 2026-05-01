import z from 'zod';

export const helloSchema = z.object({
  name: z.string(),
  profile: z.object({
    email: z.email(),
  }),
});

export type HelloSchema = z.infer<typeof helloSchema>;
