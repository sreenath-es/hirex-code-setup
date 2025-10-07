import { z } from 'zod';
import 'dotenv/config';

const envSchema = z.object({
    POSTGRESQL_DATABASE_URL: z.string(),
    NODE_ENV: z.enum(['development', 'production', 'test']),
    FRONTEND_URLS: z
        .string()
        .transform((val) => val.split('|'))
        .refine(
            (arr) =>
                arr.every((url) => z.string().url().safeParse(url).success),
            {
                message: 'All FRONTEND_URLS must be valid URLs'
            }
        ),
    MSAL_AUTHORITY: z.string().url(),
    AZURE_TENANT_ID: z.string().uuid(),
    AZURE_CLIENT_ID: z.string().uuid(),
    PORT: z.string().transform(Number).default('5000')
});

export const ENV = envSchema.parse(process.env);
