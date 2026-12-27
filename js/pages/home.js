import { initMobileMenu } from "../features/header/mobileMenu.js";
import { initTestimonialList } from "../features/testimonials/testimonialList.js";
import { initArticleList } from "../features/articles/articleList.js";
import { initEmailReveal } from "../features/promotion/emailReveal.js";
import { renderProductSection } from "../features/products/productSection.js";
import { fetchOnSale, fetchTopSelling, fetchFeatured, fetchRecently } from "../services/productApi.js";
import { initProductList } from "../features/products/productList.js";

export async function initHomePage() {
    //1. Các feature độc lập -> chạy song song cho nhanh
    await Promise.all([
        initMobileMenu(),
        initTestimonialList(),
        initArticleList(),
        initEmailReveal(),
        initProductList()
    ]);

    //2. Render các khu vực sản phẩm (dùng chung 1 component)
    await Promise.all([
        renderProductSection({
            containerId: 'top-selling-section',
            title: 'Best Sellers',
            fetchFn: fetchTopSelling,
            limit: 4, 
        }),
        renderProductSection({
            containerId: 'on-sale-section',
            title: 'On Sale', 
            fetchFn: fetchOnSale,
            limit: 4, 
        }),
        renderProductSection({
            containerId: 'featured-section',
            title: 'Featured Products',
            fetchFn: fetchFeatured,
            limit: 4, 
        }),
        renderProductSection({
            containerId: 'best-seller',
            title: 'Best Sellers',
            fetchFn: fetchTopSelling,
            limit: 4,
        }),
        renderProductSection({
            containerId: 'recently-products',
            title: 'Recently Added',
            fetchFn: fetchRecently,
            limit: 4,
        }),
    ]);
}