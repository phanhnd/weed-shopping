const API_URL = "http://localhost:3000/products"

console.log('Chay test');

//Hàm gốc: lấy toàn bộ sản phẩm 
async function getAllProducts() {
    /* const response = await fetch(API_URL);
    return response.json(); */
    try {
        const response = await fetch(API_URL);

        if(!response.ok) {
            throw new Error("Failed to fetch articles")
        }

        return await response.json();
    } catch (error) {
        console.error(error);
        throw error;
    }
}

//Lay san pham ban chay (sort theo sold giam dan)
export async function fetchTopSelling(limit = 4) {
    const products = await getAllProducts();
    return products
        .sort((a, b) => b.sold - a.sold)
        .slice(0, limit);
}

//Lay san pham noi bat (isFeatured = true)
export async function fetchFeatured(limit = 4) {
    const products = await getAllProducts();
    return products 
        .filter(p => p.featured)
        .slice(0, limit);
}

//Lay san pham dang giam gia (discount > 0)
export async function fetchOnSale(limit = 4) {
    const products = await getAllProducts();
    return products
        .filter(p => p.originalPrice > p.newPrice)
        .slice(0, limit);
}

//Lay san pham moi nhat
export async function fetchRecently(limit = 4) {
    const products = await getAllProducts();
    return products
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, limit);
}

export async function fetchProduct(params = {}) {
    //params: {category, minPrice, maxPrice, keyword, page, limit }
    let products = await getAllProducts();
    if(params.category) {
        products = products.filter(p => p.category === params.category);
    }
    return products;
}

export async function fetchProductById(id) {
    const products = await fetchProduct();
    return products.find(p => String(p.id) === String(id));
}

export async function fetchProductByCategory(category) {
    const products = await fetchProduct();
    return products.filter(p => p.category === category).slice(0, 4);
}


/* getAllProducts()
    .then(data => console.log('San pham: ', data))
    .catch(error => console.error('Loi:', error)); */
/* 
const data = await fetchTopSelling();
console.log(data); */

/* const idTest = "prd10";
const data1 = await fetchProductById("prd10");
console.log(data1); */
/* 
const categoryTest = "FLOWER";
const data2 = await fetchProductByCategory(categoryTest);
console.log(data2); */

const data3 = await fetchRecently();
console.log(data3);