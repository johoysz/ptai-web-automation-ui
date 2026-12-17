# src/config/

**Purpose:** a single, validated view of environment variables (`env.ts`, using dotenv + zod).

- Import `env` from `@config/env`. Never read `process.env` anywhere else.
- To add a variable: add it to the zod schema with a default (or as optional), then document it in `.env.example`.
- Secrets live in `.env` (git-ignored) or in CI secrets.

```ts
import { env } from '@config/env';
await page.goto(env.BASE_URL);
```
