# NyayaAI

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-mpemvp2v)

## Supabase setup

1. Create a Supabase project in the Supabase dashboard.
2. Copy the project URL and anonymous key from Project Settings > API.
3. Create a local environment file:

```bash
cp .env.example .env
```

4. Update the values in `.env`:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

5. Apply the schema migration in the Supabase SQL editor or via the Supabase CLI:

```bash
supabase db push
```

The app reads these environment variables in [src/lib/supabase.ts](src/lib/supabase.ts), and the schema is defined in [supabase/migrations/20260826135344_create_profiles_and_app_tables.sql](supabase/migrations/20260826135344_create_profiles_and_app_tables.sql).
