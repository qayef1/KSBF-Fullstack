import { useState } from "react";
import ArticleForm from "../components/ArticleForm";
import { API_URL } from "../config";

function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem("accessToken")));
    const [authError, setAuthError] = useState("");
    const [menu, setMenu] = useState("welcome");
    const isRegister = props.registerMode;

    async function handleLogin(event) {
        event.preventDefault();
        setAuthError("");

        try {
            const response = await fetch(isRegister ? API_URL + "/r333g111s" : API_URL + "/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();

            if (!response.ok) {
                setAuthError(Array.isArray(data.message) ? data.message.join(", ") : data.message);
                return;
            }

            localStorage.setItem("accessToken", data.accessToken);
            setPassword("");
            setLoggedIn(true);
            if (isRegister) {
                props.onNavigate(event, "/admin");
            }
        } catch {
            setAuthError("Gagal terhubung ke backend.");
        }
    }

    function logout() {
        localStorage.removeItem("accessToken");
        setLoggedIn(false);
        setPassword("");
        setMenu("welcome");
    }

    if (!loggedIn || isRegister) {
        return (
            <section className="mx-auto mt-20 max-w-md">
                <h1 className="mb-8 text-2xl font-semibold">
                    {isRegister ? "Registrasi" : "Admin Login"}
                </h1>
                <form onSubmit={handleLogin}>
                    <div className="mb-5">
                        <label htmlFor="email" className="mb-2 block">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                            required
                        />
                    </div>
                    <div className="mb-5">
                        <label htmlFor="password" className="mb-2 block">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            className="w-full rounded border border-neutral-700 bg-black p-3 text-white"
                            minLength={isRegister ? 8 : undefined}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded bg-white p-3 font-semibold text-black"
                    >
                        {isRegister ? "Daftar" : "Login"}
                    </button>
                </form>
                {authError && <p className="mt-4 text-sm text-red-400">{authError}</p>}
            </section>
        );
    }

    return (
        <div className="mb-20 mt-16 grid grid-cols-1 gap-10 md:grid-cols-4">
            <aside className="border-b border-neutral-800 pb-6 md:col-span-1 md:border-b-0 md:border-r md:pr-6">
                <h2 className="mb-6 text-lg font-semibold">Admin</h2>
                <button
                    type="button"
                    onClick={() => setMenu("tambah")}
                    className="w-full rounded border border-neutral-700 px-4 py-3 text-left hover:bg-neutral-900"
                >
                    Tambah Artikel
                </button>
                <button type="button" onClick={logout} className="mt-5 text-sm underline">
                    Logout
                </button>
            </aside>

            <main className="min-w-0 md:col-span-3">
                {menu === "welcome" && (
                    <h1 className="text-3xl font-semibold">Welcome!</h1>
                )}
                {menu === "tambah" && (
                    <section>
                        <h1 className="mb-6 text-2xl font-semibold">{props.editId === null ? "Tambah Artikel" : "Edit Artikel"}</h1>
                        <ArticleForm
                            judulBaru={props.judulBaru}
                            setJudulBaru={props.setJudulBaru}
                            ringkasanBaru={props.ringkasanBaru}
                            setRingkasanBaru={props.setRingkasanBaru}
                            isiBaru={props.isiBaru}
                            setIsiBaru={props.setIsiBaru}
                            gambarBaru={props.gambarBaru}
                            setGambarBaru={props.setGambarBaru}
                            tambahArtikel={props.tambahArtikel}
                            pesan={props.pesan}
                            setPesan={props.setPesan}
                            onNavigate={props.onNavigate}
                            editId={props.editId}
                        />

                        <h2 className="mb-4 mt-12 text-xl font-semibold">Daftar Artikel</h2>
                        {props.articles.map((article) => (
                            <div key={article.id} className="flex flex-wrap items-center gap-4 border-b border-neutral-800 py-4">
                                <p className="mr-auto">{article.title}</p>
                                <button type="button" onClick={() => props.editArtikel(article)} className="text-sm underline">Edit</button>
                                <button type="button" onClick={() => props.hapusArtikel(article.id)} className="text-sm underline">Hapus</button>
                            </div>
                        ))}
                    </section>
                )}
            </main>
        </div>
    );
}

export default Login;
