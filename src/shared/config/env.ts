import z from 'zod';

const envSchema = z.object({
  COGNITO_CLIENT_ID: z.string().min(1),
  COGNITO_POOL_ID: z.string().min(1),

  MAIN_TABLE_NAME: z.string().min(1),

  MEALS_BUCKET: z.string().min(1),

  MEALS_CDN: z.string().min(1),

  MEALS_QUEUE_URL: z.string().min(1),

  GEMINI_API_KEY: z.string().min(1),
});

export const env = z.parse(envSchema, process.env);

export type EnvSchema = z.infer<typeof envSchema>;
