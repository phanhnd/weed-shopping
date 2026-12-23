const reviews = [
    {
        id: 1,
        user: "Robert Downey Jr.",
        ava: "images/usRobert.png",
        date: "January 15, 2023",
        rating: "images/3s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News, and the people behind them, with details from TMDB. Pick one to see all of its coverage."
    },
    {
        id: 2,
        user: "Kaje Gyllenhaal",
        ava: "images/usJake.png",
        date: "January 17, 2024",
        rating: "images/2s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News, and the people behind them, with details from TMDB. Pick one to see all of its coverage."
    },
    {
        id: 3,
        user: "Tobey Maguire",
        ava: "images/us1.png",
        date: "January 18, 2023",
        rating: "images/5s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News, and the people behind them, with details from TMDB. Pick one to see all of its coverage."
    },
    {
        id: 4,
        user: "Tom Hardy",
        ava: "images/usTom.png",
        date: "January 19, 2024",
        rating: "images/1s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News, and the people behind them, with details from TMDB. Pick one to see all of its coverage."
    },
    {
        id: 5,
        user: "Emma Stone",
        ava: "images/usEmma.png",
        date: "January 20, 2024",
        rating: "images/4s.png",
        text: "Every Spider-Man movie and TV show covered on Spider-Man News, and the people behind them, with details from TMDB. Pick one to see all of its coverage."
    }
]

const commentList = document.querySelector('#comment-list');
const showMoreBtn = document.querySelector('.show-more');

let visibleCount = 2; 
let reviewsPerLoad = 2; 

function renderReviews(reviews) {
    const visibleReviews = reviews.slice(0, visibleCount);

    commentList.innerHTML = visibleReviews.map(review => {
        return `
            <div class="cmt-item">
                                <div class="name-date">
                                    <div class="user">
                                        <div class="ava">
                                            <img src="${review.ava}" alt="${review.user}">
                                        </div>
                                        <p class="name">${review.user}</p>
                                    </div>

                                    <div class="space">|</div>

                                    <div class="date">${review.date}</div>
                                </div>

                                <hr>

                                <div class="review-star">
                                    <img src="${review.rating}" alt="">
                                </div>

                                <div class="review-text">
                                    <p>${review.text}</p>
                                </div>
                            </div>
        `
    }).join("");

    if (visibleCount >= reviews.length) {
        showMoreBtn.style.display = "none";
    } else {
        showMoreBtn.style.display = "block";
    }
};

showMoreBtn.addEventListener("click", function() {
    visibleCount += reviewsPerLoad;

    renderReviews(reviews);
});

renderReviews(reviews);



async function getReviews(){
    try {
        const response = await fetch('http://localhost:3000/reviews');

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('Failed to fetch reviews:', error);
        throw error; 
    }
}

(async () => {
    try {
        const reviews = await getReviews();
        console.log(reviews);
        localStorage.setItem('reviewsCache', JSON.stringify(reviews));
        console.log(JSON.parse(localStorage.getItem('reviewsCache')));
    } catch (err) {
        console.error('Khong the tai reviews:', err);
    }
})()
