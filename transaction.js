const stepItems = document.querySelectorAll('.step-transaction .step');
const stepContents = document.querySelectorAll('.step-content');

stepItems.forEach((stepItem) => {
    stepItem.addEventListener('click', () => {
        stepItems.forEach((st) => {
            st.classList.remove('choosen');
        })

        stepItem.classList.add('choosen');

        const id = stepItem.id;

        stepContents.forEach((stepContent) => {
            stepContent.classList.add('not-step-now');
        })

        document.querySelector(`#${id}-step`).classList.remove('not-step-now');
    })
});

