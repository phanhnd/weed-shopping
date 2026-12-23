import { initMobileMenu } from "../features/header/mobileMenu.js";
import { initTestimonialList } from "../features/testimonials/testimonialList.js";
import { initArticleList } from "../features/articles/articleList.js";
import { initEmailReveal } from "../features/promotion/emailReveal.js";
import { renderProductSection } from "../features/products/productSection.js";
import { fetchOnSale, fetTopSelling, fetchNewArrivals, fetchFeatured } from "../services/productApi.js";

export async function initHomePage() {
    //1. Các feature độc lập -> chạy song song cho nhanh
    await Promise.all([
        initMobileMenu(),
        initTestimonialList(),
        initArticleList(),
        initEmailReveal(),
    ]);

    //2. Render các khu vực sản phẩm (dùng chung 1 component)
    await Promise.all([
        renderProductSection({
            containerId: 'top-selling-section',
            title: 'Best Sellers',
            fetchFn: fetTopSelling,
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
    ]);
}