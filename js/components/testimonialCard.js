/* 
* Render HTML cho 1 thẻ đánh giá
* @param {Object} testimonial - Dữ liệu đánh giá
* @returns {string} - Chuỗi HTML
 */

export function renderTestimonialCard(testimonial) {
    return `
        <div class="testimonials-item">
            <div class="person-comment">
                <div class="person">
                    <div class="person-img">
                        <img src="${testimonial.image}" alt="${testimonial.name}">
                    </div>
                    <p>${testimonial.name}</p>
                </div>
                <div class="space"></div>
                <div class="star">
                    <img src="${testimonial.star}" alt="star rating">
                </div>
                <div class="comment">
                    <p>${testimonial.comment}</p>
                </div>
            </div>
            <div class="date-testimonial">
                <p>${testimonial.date}</p>
            </div>
        </div>
    `;
}