import { renderProductCard } from '../../components/productCard.js';

/* 
* Render 1 khu vực sản phẩm (Top Selling, Featured, On Sale...)
* @param {Object} config
* @param {string} config.containerId - ID của thẻ div chứa khu vực 
* @param {string} config.title - Tiêu đề khu vực 
* @param {Function} config.fetchFn - Hàm lấy dữ liệu (từ productApi)
* @param {number} config.limit - Số lượng sản phẩm muốn hiển thị 
* @param {string} config.viewAllLink - Link "Xem tất cả" (tùy chọn)
 */

export async function renderProductSection(config) {
    const { containerId, title, fetchFn, limit = 4, viewAllLink = '#'} = config;

    const container = document.getElementById(containerId);
    if(!container) return; 

    //1. Hiển thị tiều đề + loading (tránh màn hình trắng khi chờ fetch)
    container.innerHTML = `
        <div class="section-header">
            <h2>${title}</h2>
            <a href="${viewAllLink}" class="view-all">View All</a>
        </div>
        <div class="section-body loading">Đang tải...</div>
    `;

    //2. Lấy dữ liệu
    const products = await fetchFn(limit);

    //3. Render luoi  san pham 
    const body = container.querySelector('.section-body');
    body.classList.remove('loading');

    if(products.length === 0) {
        body.innerHTML = '<p class="empty">Chưa có sản phẩm nào.</p>';
        return; 
    }

    body.innerHTML = `
        <div class="product-grid">
            ${products.map(renderProductCard).join('')} 
        </div>
    `;
}
