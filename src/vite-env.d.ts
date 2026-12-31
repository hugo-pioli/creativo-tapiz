/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly APP_SUPABASE_URL?: string;
  readonly APP_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
