import z from 'zod';

export const updateGoalSchema = z.object({
  goal: z.object({
    calories: z.number(),
    carbohydrates: z.number(),
    fats: z.number(),
    proteins: z.number(),
  }),
});

export type UpdateGoalSchema = z.infer<typeof updateGoalSchema>;
