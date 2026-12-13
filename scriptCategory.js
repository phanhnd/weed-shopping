const leftConcen = document.querySelector('.concentrates .lf-btn.trai');
const rightConcen = document.querySelector('.concentrates .lf-btn.phai');

const track = document.querySelector('.concentrates .item-track');
const items = document.querySelectorAll('.concentrates .items');
const tabs = document.querySelectorAll('.tab-circle .tab');

let currentIdx = 0; 
const visibleItems = 1; 

function updateCarousel() {
    const itemWidth = items[0].offsetWidth; 

    const moveDistance = (itemWidth) * currentIdx; 

    track.style.transform = `translateX(-${moveDistance}px)`;
}

rightConcen.addEventListener("click", () => {
    if(currentIdx < items.length - visibleItems) {
        tabs[currentIdx].classList.toggle("choosen");
        currentIdx++; 
        tabs[currentIdx].classList.toggle("choosen");
        updateCarousel();
    }
});

leftConcen.addEventListener("click", () => {
    if(currentIdx > 0) {
        tabs[currentIdx].classList.toggle("choosen");
        currentIdx--; 
        tabs[currentIdx].classList.toggle("choosen");
        updateCarousel();
    }
});

document.addEventListener("DOMContentLoaded", function () {
    const emailInput = document.querySelector(".email-reveal input[type='email']");
    const revealBtn = document.querySelector(".email-reveal .reveal");
    const couponCode = "ANHNOTCUTEANHCOOL";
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
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(!emailValue || !emailRegex.test(emailValue)) {
            alert("Please enter a valid email!");
            emailInput.focus();
            return;
        }

        emailInput.value = couponCode; 
        emailInput.readOnly = true; 
        emailInput.style.fontWeight = "bold";
        emailInput.style.letterSpaceing = "2px";
        emailInput.style.color = "#17a323";

        revealBtn.innerText = "Copy code";
        isRevealed = true; 
    });

    emailInput.addEventListener("keypress", function (e) {
        if(e.key === "Enter" && !isRevealed) {
            revealBtn.click();
        }
    });
})
