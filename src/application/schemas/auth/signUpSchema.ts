import z from 'zod';

export const signUpSchema = z.object({
  account: z.object({
    email: z.email(),
    password: z.string().min(8),
  }),
});

export type SignUpSchema = z.infer<typeof signUpSchema>;
