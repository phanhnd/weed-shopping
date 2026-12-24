/* 
* Lấy danh sách đánh giá khách hàng
* @returns {Promise<Array>} - Mảng các đánh giá
 */

const API_URL = "http://localhost:3000/testimonials"


export async function fetchTestimonials() {
    try {
        const response = await fetch(API_URL);
        if(!response.ok) throw new Error('Fetch failed');
        return await response.json();
    } catch (error) {
        console.error('Loi fetch testimonials:', error);
        return [];
    }
}