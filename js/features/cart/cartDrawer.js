export function initCart() {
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
        if (!cartDisplay.classList.contains("hidden")) {
            closeCart();
        }
    });

}