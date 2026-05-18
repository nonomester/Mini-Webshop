const productsContainer = document.getElementById("products");
const categoryMenu = document.getElementById("categoryMenu");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

let allProducts = [];
let currentCategory = "all";

async function loadProducts(category = "all") {

    let url = "https://fakestoreapi.com/products";

    if (category !== "all") {
        url = `https://fakestoreapi.com/products/category/${category}`;
    }

    const response = await fetch(url);
    const data = await response.json();

    allProducts = data;

    displayProducts(data);
}

function displayProducts(products) {

    productsContainer.innerHTML = "";

    products.forEach(product => {

        productsContainer.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p class="price">${product.price} $</p>

                <button class="cart-btn">
                    Kosárba
                </button>
            </div>
        `;
    });
}

async function loadCategories() {

    const response = await fetch(
        "https://fakestoreapi.com/products/categories"
    );

    const categories = await response.json();

    categories.forEach(category => {

        const btn = document.createElement("button");

        btn.textContent = category;
        btn.classList.add("category-btn");

        btn.addEventListener("click", () => {

            currentCategory = category;

            document.querySelectorAll(".category-btn")
                .forEach(btn => btn.classList.remove("active"));

            btn.classList.add("active");

            loadProducts(category);
        });

        categoryMenu.appendChild(btn);
    });
}

searchBtn.addEventListener("click", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

document.querySelector('[data-category="all"]')
    .addEventListener("click", () => {

        currentCategory = "all";

        document.querySelectorAll(".category-btn")
            .forEach(btn => btn.classList.remove("active"));

        document.querySelector('[data-category="all"]')
            .classList.add("active");

        loadProducts();
});

loadCategories();
loadProducts();