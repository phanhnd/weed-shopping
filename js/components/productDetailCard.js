/*
* Render HTML cho 1 the san pham chi tiet 
 */

function renderProductHeader(product) {
  return `
    <p class="title">${product.category}</p>
        <h1>${product.name}</h1>

        <div class="country">
            <div class="item">${product.strain}</div>
            <div class="item">Sativa 100%</div>
        </div>
  `;
}

function renderProductPrice(product) {
   return `
        <div class="price-review">
            <div class="prices">
                <p class="delete">$${product.originalPrice}</p>
                <p>$${product.price}</p>
            </div>

            <div class="star-reviews">
                <div class="star">
                    <img src="images/star.png" alt="Star">
                    <p>${product.rating}/5</p>
                </div>

                <div>|</div>

                <div class="review">
                    <p><span>${product.reviews}</span> Reviews</p>
                </div>
            </div>
        </div>
    `;
}

function renderProductAffect(product) { 
  return `
        <div class="affect">
            <div class="item">
                <div class="img">
                    <img src="images/colorfilter.png" alt="">
                </div>
                <div class="content">
                    <p class="title">EFFECT</p>
                    <p>${product.effects}</p>
                </div>
            </div>

            <div class="item">
                <div class="img">
                    <img src="images/mdi_brain-freeze-outline.png" alt="">
                </div>
                <div class="content">
                    <p class="title">MAY RELIEVE</p>
                    <p>${product.mayRelieve}</p>
                </div>
            </div>

            <div class="item">
                <div class="img">
                    <img src="images/carbon_smoke.png" alt="">
                </div>
                <div class="content">
                    <p class="title">AROMAS</p>
                    <p>${product.aromas}</p>
                </div>
            </div>
        </div>
    `;
}

function renderProductDescription(product) {
  return `
        <div class="description">
            <h3>Description</h3>
            <p>${product.description}</p>
        </div>
    `;
}

function renderProductWeight(product) {
    return `
        <div class="weight">
            <h3>Weight</h3>

            <div class="gram">
                ${product.sizes.map((size, index) => `
                    <div class="item ${index === 0 ? "chosen" : ""}">
                        ${size.name}
                    </div>
                `).join("")}
            </div>
        </div>
    `;

}

function renderIntegraPack(product) { 
   return `
        <div class="integra">
            <h3>Add Integra Pack</h3>

            <div class="gram-dola">
                ${product.integraPacks.map(pack => `
                    <div class="item">
                        <div class="tick">
                            <img src="images/Tick.png" alt="">
                        </div>

                        <p>${pack.name} (+$${pack.price.toFixed(2)})</p>
                    </div>
                `).join("")}
            </div>
        </div>
    `;
}

function renderProductOptions(product) {
  return `
    <div class="weight-integra">
      ${renderProductWeight(product)}
      ${renderIntegraPack(product)}
    </div>
  `;
}

function renderProductPurchase(product) {
    return `
        <div class="note-purchase">
            <p>
                Purchase this product now and earn
                <span>${product.points}</span> Points!
            </p>
        </div>
    `;
}

function renderProductBillItems(product) {
    return `
        <div class="product-price">
            <div class="item">
                <div class="name">${product.name} 2x</div>
                <div class="money">$${product.price.toFixed(2)}</div>
            </div>

            ${product.integraPacks.map(pack => `
                <div class="item">
                    <div class="name">Add Integra Pack - ${pack.name}</div>
                    <div class="money">$${pack.price.toFixed(2)}</div>
                </div>
            `).join("")}
        </div>
    `;
}

function renderProductAmount(product) {
    return `
        <div class="amount-add">
            <div class="amount">
                <div class="increase-decrease">
                    <div class="decrease">-</div>
                    <div class="number">2</div>
                    <div class="increase">+</div>
                </div>

                <div class="space"></div>
                <div class="note">In Stock</div>
            </div>

            <div class="add-to-cart">
                <div class="add">Add To Cart</div>
                <div>|</div>
                <div class="money">$245.00</div>
            </div>
        </div>
    `;
}

function renderProductPolicies() {
    const policies = [
        "Free Xpress Shipping on orders over $149",
        "Order before 12:00pm for sameday dispatch",
        "Support & ordering open 7 day a week"
    ];

    return `
        <div class="list-tick">
            ${policies.map(policy => `
                <div class="item">
                    <div class="img-tick">
                        <img src="images/tick-circle.png" alt="">
                    </div>
                    <p>${policy}</p>
                </div>
            `).join("")}
        </div>
    `;
}

function renderProductBill(product) {
    return `
        <div class="bill">
            ${renderProductBillItems(product)}
            ${renderProductAmount(product)}
            ${renderProductPolicies()}
        </div>
    `;
}

function renderProductMeta(product) {
    return `
        <div class="sku-categories">
            <div class="sku">
                <div>sku</div>
                <div>:</div>
                <div>${product.sku}</div>
            </div>

            <div class="categories">
                <div>Categories</div>
                <div>:</div>
                <div>${product.categories.join(", ")}</div>
            </div>
        </div>
    `;
}


export function renderProductDetailCard(product) {
  return `
    <div class="in-content">
      ${renderProductHeader(product)}
            ${renderProductPrice(product)}
            ${renderProductAffect(product)}
            ${renderProductDescription(product)}
            ${renderProductOptions(product)}
            ${renderPurchaseNote(product)}
            ${renderProductBill(product)}
            ${renderProductMeta(product)}
    </div>
  `
}