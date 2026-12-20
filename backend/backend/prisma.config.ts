import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

export default defineConfig({
    schema: 'prisma/schema.prisma',
    datasource: {
        // Migration memakai koneksi langsung (Neon), aplikasi memakai pooled DATABASE_URL.
        // Fallback mempertahankan konfigurasi PostgreSQL lokal dari Bab 10.
        url: process.env.DIRECT_URL || env('DATABASE_URL')
    }
});
