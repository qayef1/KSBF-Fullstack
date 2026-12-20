# KSBF-Fullstack

**Knowledge Should Be Free (KSBF)** adalah aplikasi artikel berbasis React (Vite), NestJS, PostgreSQL/Prisma, dan JWT. Admin dapat membuat, memperbarui, dan menghapus artikel. Groq AI membantu membuat **draf** artikel yang harus ditinjau dan disimpan secara manual oleh admin.

## Lokal

Backend: isi `backend/.env` (lihat `backend/.env.example`), kemudian dari folder `backend` jalankan `npm ci`, `npx prisma generate`, dan `npm run start:dev`. Frontend: dari folder `frontend` jalankan `npm ci` lalu `npm run dev`.

## Production (Tugas Pekan 14)

Frontend: **Vercel** (`frontend/`); backend: **Render** (`backend/`); database: **Neon PostgreSQL**. Panduan dan daftar bukti pengumpulan ada di `docs/Tugas_14/PANDUAN_DEPLOY.md`.

**Keamanan:** variabel `AI_API_KEY`, `DATABASE_URL`, `DIRECT_URL`, dan `JWT_SECRET` hanya disimpan sebagai environment variable di backend; `VITE_API_URL` adalah URL publik backend, bukan secret. Jangan commit file `.env`.
