
const REVIEWS_CACHE_KEY = 'reviewsCache';

/*
* Lưu dữ liệu reviews vào localStorage
* @param {Array} reviews 
 */

export function savaReviewsToCache(reviews) {
    try {
        localStorage.setItem(REVIEWS_CACHE_KEY, JSON.stringify(reviews));
    } catch (err) {
        console.warn('Khong the luu cache reviews:', err);
    }
}

/* 
* Lấy dữ liệu reviews từ localStorage
* @return {Array|null}
 */

export function getReviewsFromCache() {
    try {
        const raw = localStorage.getItem(REVIEWS_CACHE_KEY);
        return raw ? JSON.parse(raw) : null; 
    } catch (err) {
        console.warn('Khong the doc cache reviews:', err);
        return null; 
    }
}