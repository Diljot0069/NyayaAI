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

## Python analysis backend

The optional Python service uses pandas, NumPy, and scikit-learn to classify legal questions. Create and activate a virtual environment, then install its dependencies:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --reload-dir . --reload-exclude '.venv/*' --port 8000
```

Set `VITE_PYTHON_API_URL=http://localhost:8000` in `.env` and restart the Vite server. The frontend falls back to its local demo responses when this service is not running.

To enable real language-model responses, set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in the backend environment, then restart Uvicorn. The key must stay server-side and must never use a `VITE_` prefix. This uses a pretrained model; it is not model training. For answers grounded in your own legal dataset, add retrieval-augmented generation (RAG) by indexing trusted documents and sending relevant excerpts to the model.
