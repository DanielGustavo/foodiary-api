import z from 'zod';

export const listMealsByDayAndAccountSchema = z.object({
  date: z.iso.date().transform((date) => new Date(date)),
});

export type ListMealsByDayAndAccountSchema = z.infer<
  typeof listMealsByDayAndAccountSchema
>;
