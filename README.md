# TODO Frontend (Next.js + Tailwind)

Frontend sederhana untuk TODO API (Node.js JSON storage).

## Jalankan

```bash
# 1) Install deps
npm install

# 2) (opsional) set base API, default http://localhost:3000
echo "NEXT_PUBLIC_API_BASE=http://localhost:3000" > .env.local

# 3) Dev server
npm run dev
```

Buka http://localhost:3000

## Catatan
- Pastikan backend berjalan dan mengaktifkan CORS.
- Variabel env `NEXT_PUBLIC_API_BASE` mengarah ke base URL backend `/todos`.
