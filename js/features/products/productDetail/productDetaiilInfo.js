import { renderProductDetailCard } from "../../../components/productDetailCard.js";
import { fetchProductDetail } from "../../../services/productDetailApi.js";

export async function initProductDetail() {
    //1. Lay DOM element
    const productDetailDisplay = document.querySelector('.in-content');
    
    //2. Check neu khong ton tai
    if(!productDetailDisplay) {
        console.log('Khong ton tai phan tu');
        return;
    }

    //3. Lay du lieu
    const productDetailInfo = await fetchProductDetail();
    console.log(productDetailInfo); 

    //4. Ham render du lieu product detail
    const updateProductDetail = () => {
        productDetailDisplay.innerHTML = renderProductDetailCard(productDetailInfo[0]);
    }

    updateProductDetail();
}