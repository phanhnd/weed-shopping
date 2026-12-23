/* 
* Lấy danh sách đánh giá khách hàng
* @returns {Promise<Array>} - Mảng các đánh giá
 */


export async function fetchTestimonials() {
    try {
        const response = await fetch('../data/testimonials.js');
        if(!response.ok) throw new Error('Fetch failed');
        return await response.json();
    } catch (error) {
        console.error('Loi fetch testimonials:', error);
        return [];
    }
}