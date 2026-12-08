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

## Local legal question answers

The Python service uses extractive answers from the supplied Supreme Court judgment corpus. It does not call an LLM, require an API key, or search the internet. Create and activate a virtual environment, install backend dependencies, and build the searchable judgment index:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python judgment_search.py
uvicorn main:app --reload --reload-dir . --reload-exclude '.venv/*' --port 8000
```

The first index build extracts text from PDFs under `supreme_court_judgments/` and may take a while. Its SQLite index is stored in `backend/data/`, which is ignored by Git. Running the command again skips unchanged PDFs. Scanned PDFs without an embedded text layer are not OCR-processed.

Set `VITE_PYTHON_API_URL=http://localhost:8000` in the root `.env` file for the frontend. Answers quote and explain relevant provisions when they appear in the indexed decisions; otherwise the service returns source excerpts or says the collection did not contain an answer.
