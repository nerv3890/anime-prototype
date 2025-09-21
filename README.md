# Anime Prototype (Next.js + Supabase)

## Quick Start

1. 安裝依賴
```bash
npm install
```

2. 在 Supabase SQL Editor 執行：
```sql
create table if not exists anime (
  id serial primary key,
  title text not null
);
```

3. 設定環境變數：複製 `.env.local.example` 成 `.env.local`，填入
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. 執行
```bash
npm run dev
```

打開瀏覽器 [http://localhost:3000](http://localhost:3000)
