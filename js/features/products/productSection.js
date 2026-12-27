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

    const products = await fetchFn();

    container.innerHTML = products
        .map(product => renderProductCard(product))
        .join('');
}
