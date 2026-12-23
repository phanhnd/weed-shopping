import { renderReviewCard } from "../../components/reviewCard.js";
import { fetchReviews } from "../../services/reviewApi.js";

const INITIAL_VISIBLE = 2; 
const LOAD_PER_CLICK = 2; 

export async function initReviewList() {
    //1. Lay DOM elements
    const commentList = document.querySelector('#comment-list');
    const showMoreBtn = document.querySelector('.show-more');

    // 2. 
    if(!commentList || !showMoreBtn) return; 

    // 3. Lay du lieu (da co fallback ben trong)
    const reviews = await fetchReviews();
    if(reviews.length === 0) return; 

    //4. State cuc bo (closure)
    let visibleCount = INITIAL_VISIBLE; 

    //5. Ham render dua tren state
    const render = () => {
        const visibleReviews = reviews.slice(0, visibleCount);

        commentList.innerHTML = visibleReviews
            .map(review => renderReviewCard(review))
            .join('');

        //An nut Show More neu da hien thi het
        showMoreBtn.style.display = 
            visibleCount >= reviews.length ? 'none' : 'block';
    };

    //6. Gan su kien 
    showMoreBtn.addEventListener('click', () => {
        visibleCount += LOAD_PER_CLICK; 
        render();
    });

    // 7. Render lan dau 
    render();
}