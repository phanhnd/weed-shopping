const productsListOverall = [
    {
        id: 1,
        name: "2 Oz Deal Watermelon Zkittles + Purple Gushers",
        category: "flower",
        image: "images/flower.png",
        rating: 4.6,
        reviews: 135,
        sizes: [
            { name: "28g", price: 80 },
            { name: "1/2lb", price: 300 },
            { name: "1/4lb", price: 550 }
        ],
        soldCount: 95,
        createdAt: "2026-01-28",
        isFeatured: true,
        isOnsale: false
    },
    {
        id: 2,
        name: "Blue Dream Premium Collection",
        category: "flower",
        image: "images/flower2.png",
        rating: 4.8,
        reviews: 210,
        sizes: [
            { name: "3.5g", price: 25 },
            { name: "7g", price: 45 },
            { name: "28g", price: 150 }
        ],
        soldCount: 180,
        createdAt: "2026-02-10",
        isFeatured: true,
        isOnsale: true
    },
    {
        id: 3,
        name: "Strawberry Cough Premium",
        category: "flower",
        image: "images/flower3.png",
        rating: 4.5,
        reviews: 98,
        sizes: [
            { name: "3.5g", price: 20 },
            { name: "7g", price: 38 },
            { name: "28g", price: 130 }
        ],
        soldCount: 75,
        createdAt: "2026-03-05",
        isFeatured: false,
        isOnsale: true
    },
    {
        id: 4,
        name: "Purple Haze Special Edition",
        category: "flower",
        image: "images/flower4.png",
        rating: 4.9,
        reviews: 320,
        sizes: [
            { name: "3.5g", price: 30 },
            { name: "7g", price: 55 },
            { name: "28g", price: 180 }
        ],
        soldCount: 250,
        createdAt: "2026-04-12",
        isFeatured: true,
        isOnsale: false
    },
    {
        id: 5,
        name: "Mango Kush Classic",
        category: "flower",
        image: "images/flower5.png",
        rating: 4.3,
        reviews: 65,
        sizes: [
            { name: "3.5g", price: 18 },
            { name: "7g", price: 35 },
            { name: "28g", price: 120 }
        ],
        soldCount: 60,
        createdAt: "2026-05-20",
        isFeatured: false,
        isOnsale: false
    },
    {
        id: 6,
        name: "Vanilla Cream Extract",
        category: "concentrate",
        image: "images/flower5.png",
        rating: 4.7,
        reviews: 145,
        sizes: [
            { name: "1g", price: 35 },
            { name: "2g", price: 65 },
            { name: "5g", price: 140 }
        ],
        soldCount: 120,
        createdAt: "2026-06-01",
        isFeatured: true,
        isOnsale: true
    },
    {
        id: 7,
        name: "Golden Pineapple Extract",
        category: "concentrate",
        image: "images/flower7.png",
        rating: 4.4,
        reviews: 87,
        sizes: [
            { name: "1g", price: 30 },
            { name: "2g", price: 58 },
            { name: "5g", price: 125 }
        ],
        soldCount: 82,
        createdAt: "2026-06-15",
        isFeatured: false,
        isOnsale: false
    },
    {
        id: 8,
        name: "Cherry Blossom Vape",
        category: "vape",
        image: "images/flower8.png",
        rating: 4.6,
        reviews: 176,
        sizes: [
            { name: "0.5g", price: 25 },
            { name: "1g", price: 45 }
        ],
        soldCount: 160,
        createdAt: "2026-07-02",
        isFeatured: true,
        isOnsale: true
    },
    {
        id: 9,
        name: "Blueberry Ice Vape",
        category: "vape",
        image: "images/flower9.png",
        rating: 4.2,
        reviews: 54,
        sizes: [
            { name: "0.5g", price: 22 },
            { name: "1g", price: 40 }
        ],
        soldCount: 45,
        createdAt: "2026-07-18",
        isFeatured: false,
        isOnsale: false
    },
    {
        id: 10,
        name: "Tropical Sunset Gummies",
        category: "edibles",
        image: "images/flower.png",
        rating: 4.8,
        reviews: 290,
        sizes: [
            { name: "10pcs", price: 20 },
            { name: "20pcs", price: 35 }
        ],
        soldCount: 230,
        createdAt: "2026-08-03",
        isFeatured: true,
        isOnsale: false
    },
    {
        id: 11,
        name: "Watermelon Candy Gummies",
        category: "edibles",
        image: "images/flower2.png",
        rating: 4.5,
        reviews: 112,
        sizes: [
            { name: "10pcs", price: 18 },
            { name: "20pcs", price: 32 }
        ],
        soldCount: 105,
        createdAt: "2026-08-15",
        isFeatured: false,
        isOnsale: true
    },
    {
        id: 12,
        name: "Mint Chocolate Cookies",
        category: "edibles",
        image: "images/flower3.png",
        rating: 4.1,
        reviews: 48,
        sizes: [
            { name: "5pcs", price: 15 },
            { name: "10pcs", price: 28 }
        ],
        soldCount: 40,
        createdAt: "2026-08-22",
        isFeatured: false,
        isOnsale: false
    },
    {
        id: 13,
        name: "Orange Dream Flower",
        category: "flower",
        image: "images/flower4.png",
        rating: 4.7,
        reviews: 190,
        sizes: [
            { name: "3.5g", price: 25 },
            { name: "7g", price: 48 },
            { name: "28g", price: 160 }
        ],
        soldCount: 175,
        createdAt: "2026-09-01",
        isFeatured: true,
        isOnsale: true
    },
    {
        id: 14,
        name: "Silver Haze Collection",
        category: "flower",
        image: "images/flower5.png",
        rating: 4.4,
        reviews: 76,
        sizes: [
            { name: "3.5g", price: 22 },
            { name: "7g", price: 42 },
            { name: "28g", price: 145 }
        ],
        soldCount: 68,
        createdAt: "2026-09-10",
        isFeatured: false,
        isOnsale: false
    },
    {
        id: 15,
        name: "Strawberry Extract Gold",
        category: "concentrate",
        image: "images/flower7.png",
        rating: 4.9,
        reviews: 260,
        sizes: [
            { name: "1g", price: 40 },
            { name: "2g", price: 75 },
            { name: "5g", price: 160 }
        ],
        soldCount: 240,
        createdAt: "2026-09-18",
        isFeatured: true,
        isOnsale: false
    },
    {
        id: 16,
        name: "Lemon Fresh Vape",
        category: "vape",
        image: "images/flower7.png",
        rating: 4.3,
        reviews: 83,
        sizes: [
            { name: "0.5g", price: 24 },
            { name: "1g", price: 42 }
        ],
        soldCount: 78,
        createdAt: "2026-10-02",
        isFeatured: false,
        isOnsale: true
    },
    {
        id: 17,
        name: "Peach Paradise Gummies",
        category: "edibles",
        image: "images/flower8.png",
        rating: 4.6,
        reviews: 155,
        sizes: [
            { name: "10pcs", price: 22 },
            { name: "20pcs", price: 38 }
        ],
        soldCount: 140,
        createdAt: "2026-10-12",
        isFeatured: true,
        isOnsale: true
    },
    {
        id: 18,
        name: "Royal Purple Flower",
        category: "flower",
        image: "images/flower9.png",
        rating: 4.2,
        reviews: 42,
        sizes: [
            { name: "3.5g", price: 19 },
            { name: "7g", price: 36 },
            { name: "28g", price: 125 }
        ],
        soldCount: 35,
        createdAt: "2026-11-01",
        isFeatured: false,
        isOnsale: false
    },
    {
        id: 19,
        name: "Tropical Mango Extract",
        category: "concentrate",
        image: "images/flower2.png",
        rating: 4.7,
        reviews: 205,
        sizes: [
            { name: "1g", price: 38 },
            { name: "2g", price: 70 },
            { name: "5g", price: 150 }
        ],
        soldCount: 195,
        createdAt: "2026-11-15",
        isFeatured: true,
        isOnsale: false
    },
    {
        id: 20,
        name: "Wild Berry Candy",
        category: "edibles",
        image: "images/flower.png",
        rating: 4.5,
        reviews: 130,
        sizes: [
            { name: "10pcs", price: 20 },
            { name: "20pcs", price: 36 }
        ],
        soldCount: 115,
        createdAt: "2026-12-01",
        isFeatured: false,
        isOnsale: true
    }
];



const productDisplay = document.querySelector('#choose-your-weed-product');

const filter = document.querySelector('.filter');

// function renderProducts(data) {
//     productDisplay.innerHTML = '';

//     data.forEach(product => {
//         const defaultSize = product.sizes[0];

//         const productHTML = `
//         <div class="item-detail">
//                     <div class="item-img">
//                         <img src="${product.image}" alt="">
//                     </div>
//                     <div class="item-info">
//                         <p class="flower">${product.category}</p>
//                         <p class="name">${product.name}</p>
//                         <div class="review">
//                             <div class="review-star">
//                                 <div><img src="images/star.png" alt=""></div>
//                                 <p><span>${product.rating}</span>/5</p>
//                             </div>
//                             <div>|</div>
//                             <div>
//                                 <span>${product.reviews}</span> Reviews
//                             </div>
//                         </div>
//                         <div class="material">
//                             <p>Sativa 100%</p>
//                         </div>
//                     </div>
//                     <div class="info-buy">
//                         <div class="gram">
//                             <span class="dollar">$80.00</span> / gram
//                         </div>
//                         <div class="gram-details">
//                             <div class="gram-detail-item">${product.sizes[0].name}</div>
//                             <div class="gram-detail-item">${product.sizes[1].name}</div>
//                             <div class="gram-detail-item">${product.sizes[2].name}</div>
//                         </div>
//                         <button>Add to Cart</button>
//                     </div>
//                 </div>
//         `;
//         productDisplay.innerHTML += productHTML;
//     });
// }

const INITIAL_PRODUCTS = 4;
// renderProducts(productsListOverall.slice(0, INITIAL_PRODUCTS));


//Lay danh sach Recently Added 
function getRecentlyAdded(limit = 4) {
    return [...productsListOverall] 
        .sort((a, b) => {
            return new Date(b.createdAt) - new Date(a.createdAt);
        })
        .slice(0, limit);
}



const recentlyDisplay = document.querySelector('#recently-products');


function renderRecentlyProduct(data) {
    recentlyDisplay.innerHTML = '';
    data.forEach(product => {
         const productHTML = `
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
        productDisplay.innerHTML += productHTML;
    });
}


//Lấy danh sách best sellers
function  getBestSellers(limit = 4) {
    return [...productsListOverall]
        .sort((a, b) => b.soldCount - a.soldCount)
        .slice(0, limit);
}


//Một số cách sử dụng dữ liệu để thực hành 
//Best Seller: 4 san pham ban chay nhat
const bestSellers = [...productsListOverall]
    .sort((a, b) => b.soldCount - a.soldCount)
    .slice(0, 4);

//Recently Added: 4 san pham moi nhat
const recentlyAdded = [...productsListOverall]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 10);

console.log(recentlyAdded);

//Featured Products 
const featuredProducts = productsListOverall.filter(
    product => product.isFeatured
).slice(0, 8);

console.log(featuredProducts);

//On Sale Products 
const saleProducts = productsListOverall.filter(
    product => product.isOnsale
);

//Filter theo category
const flowerProducts = productsListOverall.filter(
    product => product.category === "flower"
);

//filter theo recently => category
const flowerRecentlyProducts = flowerProducts.filter(
    product => product.category === "flower"
).slice(0, 4);

function renderProductAllPosition(products, position) {
    if(!position) {
        console.error("Loi: Phan tu hien thi (position) khong ton tai!");
        return; 
    }

    position.innerHTML = '';


    products.forEach(product => {
        
        const productHTML = `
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
                            ${product.sizes.map(size => `
                                <div class="gram-detail-item"> 
                                    ${size.name}
                                </div>
                                `).join('')}
                        </div>
                        <button>Add to Cart</button>
                    </div>
                </div>
        `;
        position.innerHTML += productHTML;
    });
}

const displayBestDispensary = document.querySelector('#best-seller');
renderProductAllPosition(bestSellers, displayBestDispensary);
const recentlyDisplayEl = document.querySelector('.recently-added .items');
renderProductAllPosition(flowerRecentlyProducts, recentlyDisplayEl);
const featuredDisplayEl = document.querySelector('.featured-product .product-list');
// renderProductAllPosition(featuredProducts, featuredDisplayEl);

//Featured product display
// const showAllBtn = document.querySelector('#featured-product-show-all');
const INITIAL_COUNT = 4; 
let isShowingAll = false; 

function updateDisplay() {
    const productsToShow = isShowingAll ? featuredProducts : featuredProducts.slice(0, INITIAL_COUNT);

    renderProductAllPosition(productsToShow, featuredDisplayEl);

    //Cap nhat text nut 
    showAllBtn.textContent = isShowingAll ? 'Show Less' : 'Show All';

    //An nut neu tong so san pham <= 4 (khong can show all)
    showAllBtn.style.display = featuredProducts.length > INITIAL_COUNT ? 'inline-block' : 'none';
}

//Lang nghe su kien click 
showAllBtn.addEventListener('click', () => {
    isShowingAll = !isShowingAll; 
    updateDisplay();
});

updateDisplay();

const topSellingDisplayProduct = document.querySelector('.top-selling .item-carousel');
renderProductAllPosition(bestSellers, topSellingDisplayProduct);