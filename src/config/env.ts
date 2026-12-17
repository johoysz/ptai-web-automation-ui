import 'dotenv/config';
import { z } from 'zod';

/**
 * Typed, validated environment. Import `env` instead of reading process.env directly.
 * Override any value with a .env file (see .env.example) or shell variables.
 */
const schema = z.object({
  BASE_URL: z.url().default('https://staging.physicianstrust.ai'),
  AUTH_HOST: z.string().default('auth.physicianstrust.ai'),
  CI: z
    .string()
    .optional()
    .transform((v) => v === 'true' || v === '1'),
  /** Write Allure results. On by default in CI (report is a CI artifact); set ALLURE=true to try it locally. */
  ALLURE: z
    .string()
    .optional()
    .transform((v) => v === 'true' || v === '1'),
  /** Repo web URL, used to link known bugs to their vault notes in the Allure report. */
  REPO_URL: z.url().default('https://github.com/johoysz/ptai-web-automation-ui'),
  REPO_BRANCH: z.string().default('main'),
  /** Parallel workers. Staging returns 403 under heavy bursts, so keep this modest. */
  WORKERS: z.coerce.number().int().positive().optional(),
  /** Real phone number owned by QA. Only used by @live tests; leave empty to skip them. */
  LIVE_TEST_PHONE: z.string().optional().default(''),
  LIVE_TEST_NAME: z.string().optional().default('QA Bot'),
});

const parsed = schema.parse(process.env);
export const env = { ...parsed, ALLURE: parsed.ALLURE || parsed.CI };
export type Env = typeof env;
