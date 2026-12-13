document.addEventListener("DOMContentLoaded", function () {
    const leftBtn = document.querySelector(".best-dispensary .left-right.left");
    const rightBtn = document.querySelector(".best-dispensary .left-right.right");

    const track = document.querySelector(".best-dispensary .items");
    const items = document.querySelectorAll(".best-dispensary .item-detail")

    let currentIndex = 0;

    const visibleItems = 2;
    const gap = 16;

    function updateCarousel() {
        const itemWidth = items[0].offsetWidth;

        const moveDistance = (itemWidth + gap) * currentIndex;

        track.style.transform = `translateX(-${moveDistance}px)`;
    }

    rightBtn.addEventListener("click", () => {
        if (currentIndex < items.length - visibleItems) {
            currentIndex++;
            updateCarousel();
        }
    });

    leftBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });

    const prevBtn = document.querySelector(".customer-testimonials .left-right.left");
    const nextBtn = document.querySelector(".customer-testimonials .left-right.right");

    const trackCus = document.querySelector(".customer-testimonials .testimonials-list");
    const testiItems = document.querySelectorAll(".customer-testimonials .testimonials-item");

    let currentIdx = 0;
    const visibleItms = 2;
    const gap2 = 16;

    function updateCustomerTestimonials() {
        const itemWidth = testiItems[0].offsetWidth;

        const moveDistance = (itemWidth + gap2) * currentIdx;

        trackCus.style.transform = `translateX(-${moveDistance}px)`;
    }

    nextBtn.addEventListener("click", () => {
        if (currentIdx < items.length - visibleItems) {
            currentIdx++;
            updateCustomerTestimonials();
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentIdx > 0) {
            currentIdx--;
            updateCustomerTestimonials();
        }
    });

    // toggle button menu
    const menuBtn = document.querySelector(".menu-toggle");
    const menuList = document.querySelector(".menu-nav");

    menuBtn.addEventListener("click", () => {
        menuList.classList.toggle("active");
    });


    

    // check email
    const emailInput = document.querySelector(".email-reveal input[type='email']");
    const revealBtn = document.querySelector(".email-reveal .reveal");
    const couponCode = "WELCOME20";
    let isRevealed = false; 

    revealBtn.addEventListener("click", function() {
        if(isRevealed) {
            navigator.clipboard.writeText(couponCode);
            const originalText = revealBtn.innerText; 
            revealBtn.innerText = "Copied!";
            setTimeout(() => {
                revealBtn.innerText = originalText;
            }, 2000);
            return; 
        }

        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ;

        if(!emailValue || !emailRegex.test(emailValue)) {
            alert("Please enter a valid email!");
            emailInput.focus();
            return; 
        }

        emailInput.value = couponCode; 
        emailInput.readOnly = true; 
        emailInput.style.fontWeight = "bold";
        emailInput.style.letterSpacing = "2px";
        emailInput.style.color = "#17a323";

        revealBtn.innerText = "Copy code";
        isRevealed = true; 
    });

    emailInput.addEventListener("keypress", function (e) {
        if(e.key === "Enter" && !isRevealed) {
            revealBtn.click();
        }
    });


    //PRICE FILTER
    console.log('price filter');
    const minRange = document.getElementById('min-range');
    const maxRange = document.getElementById('max-range');
    const minPriceDisplay = document.getElementById('min-price');
    const maxPriceDisplay = document.getElementById('max-price');
    const applyBtn = document.querySelector('.apply-btn');

    function formatMoney(value) {
        return Number(value).toLocaleString('en-US', {
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2
        });
    }

    function updateSlider() {
        let minVal = parseInt(minRange.value);
        let maxVal = parseInt(maxRange.value);

        //Logic: khong cho phep min vuot qua max
        if(minVal > maxVal) {
            //neu keo Min vuot qua Max, day min ve lai sat max
            if(minVal > maxVal) {
                minRange.value = maxVal; 
                minVal = maxVal; 
            }

            //Tuong tu cho max 
            if(maxVal < minVal) {
                maxRange.value = minVal; 
                maxVal = minVal; 
            }

            //Cap nhat text hien thi 
            minPriceDisplay.textContent = formatMoney(minVal);
            maxPriceDisplay.textContent = formatMoney(maxVal);
        }
        minRange.addEventListener('input', updateSlider);
        maxRange.addEventListener('input', updateSlider);

        updateSlider();

        applyBtn.addEventListener('click', () => {
            const min = minRange.value; 
            const max = maxRange.value; 
            alert(`Dang loc san pham tu $${formatMoney(min)} den $${formatMoney(max)}`);
        })
    }
})



// Render product 
let categories = [];
let products = [];

const state = {
    selectedCategory: "flowers",
    selectedVariants: {}
};

const filterButtonsEl = document.getElementById("filter-buttons");
const productGridEl = document.getElementById(".choose-your-weed .items");

// Tải dữ liệu từ file JSON
async function initApp() {
    try {
        const response = await fetch("./products-v2.json");
        if(!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        categories = data.categories; 
        products = data.products;

        products.forEach((product) => {
            state.selectedVariants[product.id] = product.variants[0] || "";
        });

        renderFilters();
        renderProducts();
    } catch (error) {
        console.error("Loi khi tai du lieu: ", error);
        productGridEl.innerHTML = `<p>khong the tai danh sach san pham.</p>`
    }
}

function renderFilters() {
    filterButtonsEl.innerHTML = categories
        .map((cat) => {
            const isActive = state.selectedCategory === cat.id ? "active" : "";
            return `
                <button
                    type="button"
                    class="filter-btn ${isActive}"
                    date-category="${cat.id}"
                >
                    ${cat.label}
                </button>
            `
        }).join("");
}

function renderProducts() {
    const filteredProducts = 
        state.selectedCategory === "all"
            ? products 
            : products.filter((item) => item.category === state.selectedCategory);

    if(filteredProducts.length === 0) {
        productGridEl.innerHTML = `<p>No products found in this category.</p>`;
        return; 
    }

    productGridEl.innerHTML = filteredProducts
}


// Hien thi gio hang
const cartBtn = document.querySelector('.account-bag');
const cartDisplay = document.querySelector('.cart');
const cartOverlay = document.querySelector('#cartOverlay')
const body = document.querySelector('body');

function openCart() {
    cartDisplay.classList.remove("hidden");
    cartOverlay.classList.remove("hidden");
}

function closeCart() {
    cartDisplay.classList.add("hidden");
    cartOverlay.classList.add("hidden");
}

cartBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    openCart();
});

cartDisplay.addEventListener('click', (event) => {
    event.stopPropagation();
});

cartOverlay.addEventListener('click', closeCart);

document.addEventListener("click", () => {
    if(!cartDisplay.classList.contains("hidden")) {
        closeCart();
    }
});


//Đồng hồ đếm ngược 
const countdownEl = document.querySelector('#countdown');

const durationMs = (23 * 60 * 60 + 15 * 60) * 1000; 
const endTime = Date.now() + durationMs; 

function updateCountdown() {
    const remainingMs = endTime - Date.now();

    //Dung dong ho va xu ly giao dien khi het gio 
    if(remainingMs <= 0) {
        countdownEl.textContent = '00 : 00 : 00';
        clearInterval(timerId);
        return; 
    }

    //Quy doi mili-giay sang gio, phut, giay
    const totalSeconds = Math.floor(remainingMs / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600)/60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');

    countdownEl.textContent = `${hours} : ${minutes} : ${seconds}`;
}

updateCountdown();
const timerId = setInterval(updateCountdown, 1000);