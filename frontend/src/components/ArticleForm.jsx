import { useState } from 'react';
import { API_URL } from '../config';

function ArticleForm(props) {
    const [brief, setBrief] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [aiError, setAiError] = useState('');
    const [aiReady, setAiReady] = useState(false);

    async function buatDrafAI() {
        setAiError('');
        setAiReady(false);

        if (brief.trim().length < 10) {
            setAiError('Brief harus minimal 10 karakter.');
            return;
        }

        setAiLoading(true);
        try {
            const response = await fetch(API_URL + '/ai/draft-article', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('accessToken')
                },
                body: JSON.stringify({ brief: brief.trim() })
            });
            const data = await response.json();

            if (response.status === 401) {
                localStorage.removeItem('accessToken');
                window.location.reload();
                return;
            }
            if (!response.ok) {
                setAiError(Array.isArray(data.message) ? data.message.join(', ') : data.message);
                return;
            }

            // Hanya mengisi form sebagai draf; tidak memanggil POST /articles.
            props.setJudulBaru(data.title);
            props.setRingkasanBaru(data.summary);
            props.setIsiBaru(data.content);
            props.setPesan('');
            setAiReady(true);
        } catch {
            setAiError('Gagal terhubung ke backend AI.');
        } finally {
            setAiLoading(false);
        }
    }

    return (
        <form onSubmit={props.tambahArtikel}>
            <div className="mb-8 border-b border-neutral-800 pb-8">
                <label htmlFor="brief-ai" className="mb-2 block">Brief untuk AI (opsional)</label>
                <textarea
                    id="brief-ai"
                    rows="3"
                    maxLength={1500}
                    value={brief}
                    onChange={(event) => setBrief(event.target.value)}
                    placeholder="Contoh: Buat artikel singkat tentang keamanan password dan 2FA"
                    className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                />
                <button
                    type="button"
                    onClick={buatDrafAI}
                    disabled={aiLoading}
                    className="mt-3 rounded border border-neutral-700 px-4 py-2 disabled:opacity-50"
                >
                    {aiLoading ? 'Membuat draf...' : 'Buat Draf AI'}
                </button>
                {aiError && <p className="mt-3 text-sm text-red-400">{aiError}</p>}
                {aiReady && (
                    <p className="mt-3 text-sm text-gray-400">
                        Draf AI sudah mengisi form. Periksa dan edit sebelum menekan tombol simpan.
                    </p>
                )}
            </div>

            <div className="mb-5">
                <label htmlFor="judul-artikel" className="mb-2 block">Judul Artikel</label>
                <input
                    type="text"
                    id="judul-artikel"
                    value={props.judulBaru}
                    onChange={(e) => {
                        props.setJudulBaru(e.target.value);
                        props.setPesan('');
                    }}
                    className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                    required
                />
            </div>

            <div className="mb-5">
                <label htmlFor="ringkasan-artikel" className="mb-2 block">Ringkasan</label>
                <textarea
                    id="ringkasan-artikel"
                    rows="3"
                    value={props.ringkasanBaru}
                    onChange={(e) => props.setRingkasanBaru(e.target.value)}
                    className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                />
            </div>

            <div className="mb-5">
                <label htmlFor="isi-artikel" className="mb-2 block">Isi Artikel</label>
                <textarea
                    id="isi-artikel"
                    rows="12"
                    value={props.isiBaru}
                    onChange={(e) => {
                        props.setIsiBaru(e.target.value);
                        props.setPesan('');
                    }}
                    className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                    required
                />
            </div>

            <div className="mb-5">
                <label htmlFor="gambar-artikel" className="mb-2 block">URL Gambar (opsional)</label>
                <input
                    type="url"
                    id="gambar-artikel"
                    value={props.gambarBaru}
                    onChange={(e) => props.setGambarBaru(e.target.value)}
                    className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                />
            </div>

            <button
                type="submit"
                className="rounded bg-white px-4 py-2 font-semibold text-black"
            >
                {props.editId === null ? 'Tambah Artikel' : 'Simpan Perubahan'}
            </button>

            {props.pesan !== '' && (
                <div className="mt-5">
                    <p className="text-sm text-gray-400">{props.pesan}</p>
                    <a
                        href="/works"
                        onClick={(event) => props.onNavigate(event, '/works')}
                        className="mt-2 inline-block text-sm underline"
                    >
                        Lihat di Works
                    </a>
                </div>
            )}
        </form>
    );
}

export default ArticleForm;
