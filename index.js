//1. Khoi tao
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initStickyHeader();
    initCart();
    initFilters();
    initScrollReveal();
    initformValidation();
});

//2. Cac module chuc nang
function initMobileMenu(){
    const btn = document.querySelector('.hamburger');
    const menu = document.querySelector('.nav-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('active');
    });
}

function initCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const renderCart = () => {
        
    }
}