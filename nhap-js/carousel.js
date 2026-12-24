export function initCarousel() {

    const track = document.querySelector('.testimonials-list');

    const items = document.querySelectorAll('.testimonials-item');

    const leftBtn = document.querySelector('.left-right.left');

    const rightBtn = document.querySelector('.left-right.right');

    //Khoi tao bien dem
    let currentIndex = 0;
    const visibleItem = 2;
    const totalItems = items.length;
    console.log(totalItems);
    const gap = 20;

    function updateCarousel() {
        const itemWidth = items[0].offsetWidth;

        const offSet = currentIndex * (itemWidth + gap);

        track.style.transform = `translateX(${offSet}px)`;
    }

    rightBtn.addEventListener('click', () => {
        if (currentIndex < totalItems - visibleItem) {
            currentIndex++;
            updateCarousel();
        }
    });

    leftBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });
}
