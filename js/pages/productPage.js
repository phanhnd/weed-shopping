import { initFeaturedProduct } from '../features/products/productList';
import { initEmailReveal } from '../features/promotion/emailReveal.js';
import { initReviewList } from '../features/reviews/reviewList.js';

export async function initProductPage() {
    await Promise.all([
        initFeaturedProduct(),
        initReviewList(),
        initEmailReveal()
    ]);
}