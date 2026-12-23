/* 
tính năng: 
* quản lý trạng thái isShowAll
* Cắt mảng
* render danh sách, gắn sự kiện 
 */

import { renderArticleCard } from "../../components/articleCard.js";
import { fetchArticles } from "../../services/articleApi.js";

//Cau hinh
const INITIAL_ARTICLES = 3; 

//Trang thai (State) - nam trong closure, khong dinh bien toan cuc
let allArticles = [];
let isShowAll = false; 

export async function initArticleList() {
    //1. lay DOM Element
    const articleList = document.querySelector('.reports');
    const showAllBtn = document.querySelector('.weed-education .show-all');

    //2. Phong thu: Trang nay khong co section bai viet -> dung 
    if(!articleList || !showAllBtn) return; 

    //3. Lay du lieu 
    allArticles = await fetchArticles();
    if(allArticles.length === 0) return; 

    //4. Ham render danh sach dua tren state hien tai 
    const updateArticles = () => {
        const displayedArticles = isShowAll ? allArticles : allArticles.slice(0, INITIAL_ARTICLES);

        //Render hàng loạt bằng cách join mảng (tối ưu hơn += trong vòng lặp)
        articleList.innerHTML = displayedArticles
            .map(article => renderArticleCard(article))
            .join('');

        showAllBtn.textContent = isShowAll ? 'Show Less' : 'Show All';
    };

    //5. Gan su kien 
    showAllBtn.addEventListener('click', () => {
        isShowAll = !isShowAll; 
        updateArticles();
    });

    //6. Render lan dau 
    updateArticles();
}