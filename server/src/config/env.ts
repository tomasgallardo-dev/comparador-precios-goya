import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();


const envSchema = z.object ({
    PORT: z.coerce.number(),
    MONGODB_URI: z.string(),
    JWT_SECRET: z.string().min(32),
    JWT_EXPIRES_MINUTES: z.coerce.number(),
    JWT_REFRESH_SECRET: z.string().min(32),
    JWT_REFRESH_EXPIRES_DAYS: z.coerce.number(),
});

export const env = envSchema.parse(process.env);
export type Env = z.infer<typeof envSchema>;