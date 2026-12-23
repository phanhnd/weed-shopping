
/* 
* Render HTML cho thẻ product 
* @param {Object} product - Du lieu cua san pham 
* @returns {string} - chuoi HTML 
 */

export function renderProductCard(product) {
    return `
        <div class="item-detail">
                    <div class="item-img">
                        <img src="${product.image}" alt="">
                    </div>
                    <div class="item-info">
                        <p class="flower">${product.category}</p>
                        <p class="name">${product.name}</p>
                        <div class="review">
                            <div class="review-star">
                                <div><img src="images/star.png" alt=""></div>
                                <p><span>${product.rating}</span>/5</p>
                            </div>
                            <div>|</div>
                            <div>
                                <span>${product.reviews}</span> Reviews
                            </div>
                        </div>
                        <div class="material">
                            <p>Sativa 100%</p>
                        </div>
                    </div>
                    <div class="info-buy">
                        <div class="gram">
                            <span class="dollar">$80.00</span> / gram
                        </div>
                        <div class="gram-details">
                            <div class="gram-detail-item">${product.sizes[0].name}</div>
                            <div class="gram-detail-item">${product.sizes[1].name}</div>
                            <div class="gram-detail-item">${product.sizes[2].name}</div>
                        </div>
                        <button>Add to Cart</button>
                    </div>
                </div>
    `;
}