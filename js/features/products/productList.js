import { renderProductCard } from "../../components/productCard.js";
import { fetchProduct } from "../../services/productApi.js";

export async function initProductList() {
    const container = document.getElementById('choose-your-weed-product');
    if (!container) return;

    const allProducts = await fetchProduct();

    const render = (products) => {
        container.innerHTML = products.length
            ? products.map(renderProductCard).join('')
            : `<div class="empty">No product right now.</div>`
    };

    //render ban dau default: flowers
    const activeCategorie = document.querySelector('.categorie.choosen');
    const initialCategory = activeCategorie?.dataset.category || 'all';
    render(filterByCategory(allProducts, initialCategory));

    // Lắng nghe sự kiện từ interestFilter
    document.addEventListener('product:filter', (e) => {
        const { category } = e.detail;
        render(filterByCategory(allProducts, category));
    });
}

function filterByCategory(products, category) {
    if(!category || category === 'all') return products;

    return products.filter(p => 
        (p.category || '').toLowerCase() === category.toLowerCase()
    ).slice(0, 4);
}

// const cate1 = "FLOWERS";
// const products = await fetchProduct();
// const data = filterByCategory(products, cate1);
// console.log(data);