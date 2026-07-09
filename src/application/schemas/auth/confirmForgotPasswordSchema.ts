import z from 'zod';

export const confirmForgotPasswordSchema = z.object({
  email: z.email(),
  newPassword: z.string().min(8),
  confirmationCode: z.string().min(1),
});

export type ConfirmForgotPasswordSchema = z.infer<
  typeof confirmForgotPasswordSchema
>;
