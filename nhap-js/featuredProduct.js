/* const products = [
    {
        id: 1,
        name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
        category: "FLOWER",
        image: "images/sprd1.jpg",
        rating: 4.6,
        reviews: 135,
        type: "Sativa 100%",
        price: 80.00,
        unit: "gram",
        sizes: ["28g", "1/2lb", "1/4lb"]
    },
    {
        id: 2,
        name: "Blue Dream Premium Flower",
        category: "FLOWER",
        image: "images/sprd2.jpg",
        rating: 4.8,
        reviews: 210,
        type: "Sativa 80%",
        price: 95.00,
        unit: "gram",
        sizes: ["28g", "1/2lb", "1/4lb"]
    },
    {
        id: 3,
        name: "Purple Haze Special Edition",
        category: "FLOWER",
        image: "images/sprd3.jpg",
        rating: 4.5,
        reviews: 98,
        type: "Indica 100%",
        price: 75.00,
        unit: "gram",
        sizes: ["28g", "1/2lb", "1/4lb"]
    },
    {
        id: 4,
        name: "OG Kush Premium Collection",
        category: "FLOWER",
        image: "images/sprd4.jpg",
        rating: 4.9,
        reviews: 320,
        type: "Hybrid 100%",
        price: 100.00,
        unit: "gram",
        sizes: ["28g", "1/2lb", "1/4lb"]
    }
];

const productList = document.querySelector('#product-list');

function renderProducts(products) {
    productList.innerHTML = products.map(product => {
        return `
            <div class="item-detail" data-id="${product.id}">
                    <div class="item-img">
                        <img src="${product.image}" alt="${product.name}">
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
                            <p>${product.type}</p>
                        </div>
                    </div>
                    <div class="info-buy">
                        <div class="gram">
                            <span class="dollar">${product.price}</span> / gram
                        </div>
                        <div class="gram-details">
                            <div class="gram-detail-item">${product.sizes[0]}</div>
                            <div class="gram-detail-item">${product.sizes[1]}</div>
                            <div class="gram-detail-item">${product.sizes[2]}</div>
                        </div>
                        <button>Add to Cart</button>
                    </div>
                </div>
        `
    }).join("");
}

renderProducts(products) */