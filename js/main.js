import { initCommonFeatures, initPageFeatures } from "./router.js";

document.addEventListener('DOMContentLoaded', async () => {
    const page = document.body.dataset.page || 'home';

    await initCommonFeatures();
    await initPageFeatures(page);
});