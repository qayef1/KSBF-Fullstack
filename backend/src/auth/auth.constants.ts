import 'dotenv/config';

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32) {
    throw new Error('JWT_SECRET minimal 32 karakter harus diisi di backend/.env');
}

export const JWT_SECRET: string = secret;
