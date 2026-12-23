const API_URL = "http://localhost:3000/products"

//Hàm gốc: lấy toàn bộ sản phẩm 
async function getAllProducts() {
    const response = await fetch(API_URL);
    return response.json();
}

//Lay san pham ban chay (sort theo sold giam dan)
export async function fetTopSelling(limit = 4) {
    const products = await getAllProducts();
    return products
        .sort((a, b) => b.sold - a.sold)
        .slice(0, limit);
}

//Lay san pham noi bat (isFeatured = true)
export async function fetchFeatured(limit = 4) {
    const products = await getAllProducts();
    return products 
        .filter(p => p.isFeatured)
        .slice(0, limit);
}

//Lay san pham dang giam gia (discount > 0)
export async function fetchOnSale(limit = 4) {
    const products = await getAllProducts();
    return products
        .filter(p => p.discount && p.discount > 0)
        .slice(0, limit);
}

//Lay san pham moi nhat
export async function fetchNewArrivals(limit = 4) {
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
    return products.find(p => p.id === Number(id));
}