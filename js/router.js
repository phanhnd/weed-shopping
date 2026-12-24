/*
* Khởi tạo các feature dùng chung cho mọi trang 
 */
export async function initCommonFeatures() {
    try {
        const { initMobileMenu } = await import('./features/header/mobileMenu.js');
        initMobileMenu();

        const { initLimitedOfferCountdown } = await import('./features/header/limitedOfferCountdown.js');
        initLimitedOfferCountdown();

        const { initEmailReveal } = await import('./features/promotion/emailReveal.js');
        initEmailReveal();

        const { initCart } = await import('./features/cart/cartDrawer.js');
        initCart();
    } catch (err) {
        console.error('Loi khoi tao common features:', err);
    }
}

/*
* Khởi tạo feature riêng theo từng trang
* @param {string} page - Giá trị data-page trên body 
 */
export async function initPageFeatures(page) {
    const pageMap = {
        home: () => import('./pages/home.js'),
        product: () => import('./pages/productPage.js'),
        transaction: () => import('./pages/transaction.js'),
        category: () => import('./pages/category.js')
    }

    const loader = pageMap[page];
    if(!loader) {
        console.warn(`Khong tim thay module cho trang: "${page}"`);
        return;
    }

    try {
        const module = await loader();

        const fnName = `init${page.charAt(0).toUpperCase() + page.slice(1)}Page`;
        const initFn = module[fnName];

        if(typeof initFn !== 'function') {
            console.warn(`Module trang "${page}" thieu ham "${fnName}"`);
            return;
        }

        await initFn();
    } catch (err) {
        console.error(`Loi khoi tao trang "${page}":`, err);
    }
}