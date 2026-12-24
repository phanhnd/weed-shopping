/* 
* Khởi tạo carousel dùng chung 
 */

export function initCarousel(track, items, leftBtn, rightBtn) {
    console.log('function initCarousel is running!')
    console.log(items);
    //Khoi tao bien dem
    let currentIndex = 0;
    const visibleItem = 2;
    const totalItems = items.length;
    console.log(totalItems);
    const gap = 20;

    const itemTrack = track.querySelector('.testimonials-item');
    console.log(itemTrack);

    function updateCarousel() {
        const itemWidth = itemTrack.offsetWidth;
        console.log(itemWidth);

        const offSet = currentIndex * (itemWidth + gap);

        track.style.transform = `translateX(-${offSet}px)`;
    }

    rightBtn.addEventListener('click', () => {
        console.log('right btn clicked!')
        if (currentIndex < totalItems - visibleItem) {
            currentIndex++;
            updateCarousel();
        }
    });

    leftBtn.addEventListener('click', () => {
        console.log('leftbtn clicked!')
        if (currentIndex > 0) {
            currentIndex--;
            updateCarousel();
        }
    });
}
