/*
* Render HTML cho 1 thẻ đánh giá 
* @param {Object} review - Dữ liệu đánh giá
* @returns {string} - chuỗi HTML  
 */

export function renderReviewCard(review) {
     return `
        <div class="cmt-item">
            <div class="name-date">
                <div class="user">
                    <div class="ava">
                        <img src="${review.ava}" alt="${review.user}">
                    </div>
                    <p class="name">${review.user}</p>
                </div>
                <div class="space">|</div>
                <div class="date">${review.date}</div>
            </div>
            <hr>
            <div class="review-star">
                <img src="${review.rating}" alt="rating">
            </div>
            <div class="review-text">
                <p>${review.text}</p>
            </div>
        </div>
    `;
}