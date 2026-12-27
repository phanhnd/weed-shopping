export function initProductFilter() {
    const categoryContainer = document.getElementById('categories');
    const showAllBtn = document.getElementById('interests-show-all');

    if (!categoryContainer) return;

    const categories = categoryContainer.querySelectorAll('.categorie');

    const setChoosen = (targetCategory) => {
        categories.forEach(categorie => categorie.classList.remove('choosen'));
        targetCategory.classList.add('choosen');
    };

    const emitFilter = (category) => {
        document.dispatchEvent(new CustomEvent('product:filter', {
            detail: { category }
        }));
    };

    categories.forEach(cate => {
        cate.addEventListener('click', () => {
            setActive(cate);
            emitFilter(cate.dataset.category);
        });
    });

     showAllBtn?.addEventListener('click', (e) => {
        e.preventDefault();

        // Chọn pill "Shop All Weed" (data-category="all") làm mặc định
        const allCate = categoryContainer.querySelector('[data-category="all"]');
        if (allCate) setActive(allCate);

        emitFilter('all');
    });
}