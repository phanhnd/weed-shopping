const articles = [
    {
        id: 1, 
        image: "images/report12.png",
        date: "January 24, 2023",
        title: "12 Mistakes To Avoid When Buying Cannabis Online",
        description: "Buying cannabis online can be a great way to get your hands on the products you need without leaving of your home. But ...",
        url: "article/article-1.html"
    },
    {
        id: 2, 
        image: "images/report22.png",
        date: "December 12, 2023",
        title: "How To Store Cannabis and Keep it Fresh and Potent?",
        description: "Cannabis packaging has advanced dramatically in recent years, whether your state has a medicinal marijuana programme, legal adult-use weed, or both. Most...",
        url: "article/article-2.html"
    },
    {
        id: 3, 
        image: "images/report3.png",
        date: "April 17, 2023",
        title: "The Ultimate Guide to Checking the Quality of Cannabis",
        description: "Quality cannabis is a term used to describe cannabis products the meet specific standards of excellence. It is essential to understand what quality cannabis means, ...",
        url: "article/article-3.html"
    },
    {
        id: 4, 
        image: "images/report12.png",
        date: "Feburary 10, 2022",
        title: "Understanding Cannabis Products",
        description: "Learn about different cannabis products and important about their characteristics.",
        url: "article/article-4.html"
    },
    {
        id: 5, 
        image: "images/report22.png",
        date: "November 20, 2022",
        title: "A Beginner's Guide to Cannabis Education",
        description: "Explore essential educational information and responsible-use considerations.",
        url: "article/article-5.html"
    },
    {
        id: 6, 
        image: "images/report3.png",
        date: "January 8, 2023",
        title: "Cannabis: Frequently Asked Questions",
        description: "Find answers to common questions about cannabis and its regulation.",
        url: "article/article-6.html"
    }
];

const articleList = document.querySelector('.reports');
const showAllBtn = document.querySelector('.weed-education .show-all');

//Ham render du lieu
function renderArticles(data){
    articleList.innerHTML = '';

    data.forEach(article => {
        const articleHtml = `
         <div class="report">
                        <div class="report-img">
                            <img src="${article.image}" alt="${article.title}" class="article-image">
                        </div>
                        <div class="report-content">
                            <p class="date">${article.date}</p>
                            <h4>${article.title}</h4>
                            <p>${article.description}</p>
                            <div class="read-more"><a href="${article.url}">Read More</a></div>
                        </div>
                    </div>
        `;
        articleList.innerHTML += articleHtml;
    });
}

// renderArticles(articles);

const INITIAL_ARTICLES = 3; 

let isShowAll = false; 

function updateArticles() {
    let displayedArticles; 

    if(isShowAll) {
        displayedArticles = articles;
        showAllBtn.textContent = 'Show Less';
    } else {
        displayedArticles = articles.slice(0, INITIAL_ARTICLES);
        showAllBtn.textContent = 'Show All';
    }

    renderArticles(displayedArticles);
}

showAllBtn.addEventListener('click', () => {
    isShowAll = !isShowAll; 
    updateArticles();
});