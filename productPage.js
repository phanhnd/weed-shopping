

const titleItems = document.querySelectorAll('.comment .titles .item');
const contentItems = document.querySelectorAll('.comment .content');

titleItems.forEach(button => {
    button.addEventListener("click", () => {
        titleItems.forEach(btn => {
            btn.classList.remove("choosen");
        });

        contentItems.forEach(content => {
            content.classList.add("off");
        })

        button.classList.add("choosen");

        const id = button.id;

        document.querySelector(`.${id}-frame`).classList.remove("off");
    });
});

const largePic = document.querySelector('.large-img');

const smallPics = document.querySelectorAll('.small-item');

smallPics.forEach(item => {
    item.addEventListener('click', () => {
        smallPics.forEach(it =>  {
            it.classList.remove("choosen");
        });

        item.classList.add("choosen");

        largePic.innerHTML = '';
        largePic.appendChild(item.querySelector('img').cloneNode(true));
    })
})

// Hien thi gio hang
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
    if(!cartDisplay.classList.contains("hidden")) {
        closeCart();
    }
});

//Ho tro bam phim Esc de quay lai man hinh chinh 
document.addEventListener("keydown", (event) => {
    if(event.key === "Escape" && !cartDisplay.classList.contains("hidden")) {
        closeCart();
    }
});



//render data gio hang

const cartState = {
    groups: [
        {
            id: "grp-1",
            mainItem: {
                id: "prod-101",
                name: "Mix And Match Shatter/Budder 28g (4 X 70)",
                image: "/images/prd.png",
                qty: 2,
                unitPrice: 120.0,
                displayTotal: 245.0,
            },

            addons: [
                {
                    id: "addon-1",
                    name: "Add Integra Pack - 4g",
                    qty: 1,
                    unitPrice: 2.0,
                    lineTotal: 2.0,
                },
                {
                    id: "addon-2",
                    name: "Add Integra Pack - 8g",
                    qty: 1,
                    unitPrice: 3.0,
                    lineTotal: 3.0,
                }
            ],

            subtotal: 245.0, 
            showSubtotal: true, 
        },
        {
            id: "grp-2",
            mainItem: {
                id: "prod-202",
                name: "Shipwreck Edibles Gummy",
                image: "/images/prd2.png",
                qty: 5, 
                unitPrice: 13.0,
                displayTotal: 65.0,
            },
            addons: [],
            subtotal: 65.0,
            showSubtotal: false, 
        },
    ],
};


const formatMoney = (num) => 
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
    }).format(num);

function getGrandTotal(groups) {
    return groups.reduce((sum, grp) => {
        const mainVal = grp.mainItem.displayTotal ?? grp.mainItem.qty * grp.mainItem.unitPrice;
        const addonsVal = grp.addons.reduce(
            (aSum, a) => aSum + (a.lineTotal ?? a.qty * a .unitPrice),
            0
        );

        return sum + (grp.showSubtotal ? grp.subtotal : mainVal + addonsVal);
    }, 0);
}

function renderCart(state, rootEl) {
    const countEl = rootEl.querySelector('#cart-count');
    const listEl = rootEl.querySelector("#cart-groups");
    const totalEl = rootEl.querySelector("#cart-total");

    countEl.textContent = `(${state.groups.length})`;

    listEl.innerHTML = state.groups
        .map((grp) => {
            const { mainItem, addons, subtotal, showSubtotal } = grp; 
            const mainAmount = mainItem.displayTotal ?? mainItem.qty * mainItem.unitPrice; 

            const addonsHtml = addons 
                .map((addon) => {
                    const addonAmount = addon.lineTotal ?? addon.qty * addon.unitPrice; 
                    return `
                    `
                }).join("");
        })
}