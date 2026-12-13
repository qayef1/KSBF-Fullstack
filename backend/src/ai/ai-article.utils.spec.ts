import { normalizeArticleDraft } from './ai-article.utils';

describe('normalizeArticleDraft', () => {
    it('mempertahankan objek yang valid', () => {
        expect(normalizeArticleDraft({
            title: 'Judul artikel',
            summary: 'Ringkasan artikel',
            content: 'Isi artikel yang panjang dan valid.'
        })).toEqual({
            title: 'Judul artikel',
            summary: 'Ringkasan artikel',
            content: 'Isi artikel yang panjang dan valid.'
        });
    });

    it('menggunakan fallback ketika model tidak mengikuti format', () => {
        const result = normalizeArticleDraft('HACKED');
        expect(result.title).toBe('Draf artikel');
        expect(result.content.length).toBeGreaterThanOrEqual(10);
    });

    it('mengoreksi field yang salah tipe dan terlalu panjang', () => {
        const result = normalizeArticleDraft({
            title: 123,
            summary: 'x'.repeat(600),
            content: null
        });
        expect(result.title).toBe('Draf artikel');
        expect(result.summary.length).toBe(500);
        expect(result.content).toContain('Silakan lengkapi');
    });
});
