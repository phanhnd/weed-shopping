/**
 * Thêm hiệu ứng fade-in khi element xuất hiện trong viewport
 * @param {string} selector - CSS selector của các element cần hiệu ứng 
 */

export function initScrollReveal(selector = '.reveal-on-scroll') {
    const elements = document.querySelectorAll(selector);
    if(elements.length === 0) return; 

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, 
        rootMargin: '0px 0px -50px 0px'
    });
    elements.forEach(el => observer.observe(el));
}