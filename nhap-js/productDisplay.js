const product = {
    id: "product-001",

    //Basic information 
    name: "Mix And Match Shatter/Budder 28g",
    category: ["Concentrates"],
    tag: ["Indica", "Sativa 100%"],
    sku: "N/A",

    images: [
        "images/product-1.jpg",
        "images/product-2.png"
    ],

    price: {
        original: 200, 
        current: 120
    },

    rating: {
        average: 4.6, 
        totalReviews: 135
    },

    //2. Product Attributes 
    attributes: {
        effects: [
            "Calming", 
            "Creative", 
            "Happy", 
            "Relaxing", 
            "Uplifting"
        ],

        mayRelieve: [
            "Anxiety", 
            "Arthritis", 
            "Chronic Pain", 
            "Depression"
        ],

        aromas: [
            "Chemical", 
            "Citrus",
            "Earthy",
            "Pungent", 
            "Sour"
        ]
    },

    //3. Product Content 
    description: {
        short: "Jungle Diamonds is a slightly indica dominant hybrid...",
        full: "Jungle Diamonds is a slightly indica dominant hybrid strain (60% indica/40% sativa) created through crossing the infamous Slurricane X Gorilla Gle #4 strains."
    },

    //4. Product Variants 
    variants: [
        {
            id: "weight-1",
            name: "28g", 
            price: 120, 
            stock: 20, 
            sku: "SKU-001"
        },
        {
            id: "weight-2", 
            name: "1/2lb",
            price: 300, 
            stock: 10, 
            sku: "SKU-002"
        }, 
        {
            id: "weight-3",
            name: "1/4lb",
            price: 500, 
            stock: 5, 
            sku: "SKU-003"
        }
    ], 

    //5. Add-on Options 
    addOns: [
        {
            id: "addon-1", 
            name: "Integra Pack - 4g",
            price: 2
        }, 
        {
            id: "addon-2", 
            name: "Integra Pack - 8g",
            price: 3
        }
    ],

    //6. Additional Information 
    points: 80, 

    shipping: [
        "Free Express Shipping on orders over $149", 
        "Order before 12:00pm for same-day dispatch", 
        "Support & ordering open 7 days a week"
    ]
};

let product = {};

async function getProduct(id) {
    try {
        const response = await fetch(
            `http://localhost:3001/products/${id}`
        );

        if(!response.ok) {
            throw new Error("Cannot get product");
        }

        product = await response.json();
        console.log(product);
    } catch (error) {
        console.error(error);
    }
}

getProduct("product-001");

function renderVariants(variants) {
    const container = document.querySelector(".weight-list");

    container.innerHTML = variants.map(variant => 
        console.log(variant)
    );
}

