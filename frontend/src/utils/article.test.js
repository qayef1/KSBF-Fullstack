import { describe, expect, it } from "vitest";
import { isValidArticle, toArticleView, removeArticleById } from "./article";

describe("isValidArticle", () => {
    it("menerima judul dan isi yang terisi (normal)", () => {
        expect(isValidArticle("Artikel baru", "Isi artikel baru")).toBe(true);
    });

    it("menolak judul kosong", () => {
        expect(isValidArticle("", "Isi artikel")).toBe(false);
    });

    it("menolak isi yang hanya berupa spasi (edge case)", () => {
        expect(isValidArticle("Judul", "   ")).toBe(false);
    });
});

describe("toArticleView", () => {
    it("membuat link dari id artikel (normal)", () => {
        const result = toArticleView({ id: "123", title: "Judul" });
        expect(result.link).toBe("/article/123");
        expect(result.title).toBe("Judul");
    });

    it("mempertahankan atribut optional yang tidak ada (edge case)", () => {
        const result = toArticleView({ id: "abc", content: "Isi" });
        expect(result).toEqual({ id: "abc", content: "Isi", link: "/article/abc" });
    });

    it("tidak mengubah objek input", () => {
        const input = { id: "xyz", title: "Judul" };
        toArticleView(input);
        expect(input).toEqual({ id: "xyz", title: "Judul" });
    });
});

describe("removeArticleById", () => {
    const articles = [
        { id: "a", title: "A" },
        { id: "b", title: "B" }
    ];

    it("menghapus artikel berdasarkan id (normal)", () => {
        expect(removeArticleById(articles, "a")).toEqual([{ id: "b", title: "B" }]);
    });

    it("mengembalikan daftar semula bila id tidak ditemukan (edge case)", () => {
        expect(removeArticleById(articles, "tidak-ada")).toEqual(articles);
    });

    it("tidak mengubah array asli", () => {
        const before = [...articles];
        removeArticleById(articles, "a");
        expect(articles).toEqual(before);
    });
});
