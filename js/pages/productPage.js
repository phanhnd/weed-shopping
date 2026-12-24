// import { initFeaturedProduct } from '../features/products/productList.js';
import { initEmailReveal } from '../features/promotion/emailReveal.js';
// import { initReviewList } from '../features/reviews/reviewList.js';
import { initProductDetail } from '../features/products/productDetail/productDetaiilInfo.js';

export async function initProductPage() {
    await Promise.all([
        // initFeaturedProduct(),
        // initReviewList(),
        initEmailReveal(),
        initProductDetail()
    ]);
}