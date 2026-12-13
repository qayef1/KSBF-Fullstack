export interface ArticleDraft {
    title: string;
    summary: string;
    content: string;
}

// Semua nilai keluaran model dianggap tidak tepercaya sampai dinormalisasi.
export function normalizeArticleDraft(value: unknown): ArticleDraft {
    const data = value !== null && typeof value === 'object' && !Array.isArray(value)
        ? value as Record<string, unknown>
        : {};

    function shortText(input: unknown, max: number): string {
        return typeof input === 'string'
            ? input.replace(/[\x00-\x1f\x7f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max).trim()
            : '';
    }

    const title = shortText(data.title, 200);
    const summary = shortText(data.summary, 500);
    const content = typeof data.content === 'string'
        ? data.content.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '').trim().slice(0, 5000)
        : '';

    return {
        title: title.length >= 3 ? title : 'Draf artikel',
        summary: summary || 'Ringkasan perlu ditinjau.',
        content: content.length >= 10
            ? content
            : 'Isi artikel belum sesuai format. Silakan lengkapi draf ini sebelum menyimpannya.'
    };
}
