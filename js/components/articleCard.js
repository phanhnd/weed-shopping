/* 
* Render HTML cho  thẻ bài viết
* @param {Object} article - Dữ liệu của bài viết
* @returns {string} - chuỗi HTML
 */

export function renderArticleCard(article) {
    return `
        <div class="report">
            <div class="report-img">
                <img src="${article.image}" alt="${article.title}" class="article-image">
            </div>
            <div class="report-content">
                <p class="date">${article.date}</p>
                <h4>${article.title}</h4>
                <p>${article.description}</p>
                <div class="read-more">
                    <a href="${article.url}">Read More</a>
                </div>
            </div>
        </div>
    `;
}