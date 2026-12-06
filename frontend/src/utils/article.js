// Fungsi JavaScript murni yang dipakai oleh App.jsx.

export function isValidArticle(title, content) {
    return title.trim() !== "" && content.trim() !== "";
}

export function toArticleView(article) {
    return {
        ...article,
        link: "/article/" + article.id
    };
}

export function removeArticleById(articles, id) {
    return articles.filter((article) => article.id !== id);
}
