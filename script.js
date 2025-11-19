let allProducts = [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Fetch Data From JSON FIle 
async function loadProducts() 
{
    try 
    {
        const response = await fetch("product.json");
        const products = await response.json();

        allProducts = products;  // store data globally
        
        // Show all products on shop page (shop.html)
        if (document.getElementById("product-list")) 
        {
            displayProducts(allProducts);
        }

        // Show most popular products on home page (index.html)
        if (document.getElementById("most-popular-list")) 
        {
            displayMostPopular(allProducts);
        }   

        // Show trending now products on home page (index.html)
        if (document.getElementById("trending-now-list")) 
        {
            displayTrendingNow(allProducts);
        }
    }
    catch (error) 
    {
        console.error("Error loading products:", error);
    }
}

// Show Products and Their Data in index.html
function displayMostPopular(products)
{
    const popularIds = [2, 7, 8, 9, 10 , 11]; // popular product IDs
    const popularProducts = products.filter(product => popularIds.includes(product.id));

    const popularList = document.getElementById("most-popular-list");
    const popularHTML = popularProducts.map(product => `
        <div class="col-md-4 col-sm-6 mb-4">
            <div class="product-card position-relative overflow-hidden">        
                <div class="position-relative img-container">
                    <img src="${product.img}" alt="${product.name}" class="w-100 img-wrapper"> 
                    ${product.sale ? `<span class="position-absolute top-0 start-0 bg-light text-dark rounded-pill px-3 py-1 small m-2">Sale!</span>` : ""}
                    <button
                       class="position-absolute top-0 end-0 bg-white text-success rounded-circle m-2 p-1 add-to-cart-icon "
                       data-name="${product.name}"
                       data-price="${product.price.replace('$', '')}"
                       data-img="${product.img}"
                       title="Add to Cart">
                       <i class="fa-solid fa-cart-shopping fs-5"></i>
                    </button>
                </div> 
                <p class="mt-2 text-muted small">${product.category}</p>
                <h5 class="font-georgia text-custom-green">${product.name}</h5> 
                <div class="product-rating">
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>  
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                </div> 
                <p class="fw-bold text-secondary">
                   ${product.oldPrice ? `<span class="text-muted text-decoration-line-through me-2">${product.oldPrice}</span>` : ""} ${product.price}
                </p>
            </div>
        </div>`
    ).join("");

    // Insert all at once (faster & cleaner)
    popularList.innerHTML = popularHTML;
    attachCartButtons();
}

// Show trending now Products and Their Data in index.html
function displayTrendingNow(products)
{
    const popularIds = [1, 2, 3]; // popular product IDs
    const popularProducts = products.filter(product => popularIds.includes(product.id));

    const popularList = document.getElementById("trending-now-list");
    const popularHTML = popularProducts.map(product => `
        <div class="col-md-4 col-sm-6 mb-4">
            <div class="product-card position-relative overflow-hidden">        
                <div class="position-relative img-container">
                    <img src="${product.img}" alt="${product.name}" class="w-100 img-wrapper"> 
                    ${product.sale ? `<span class="position-absolute top-0 start-0 bg-light text-dark rounded-pill px-3 py-1 small m-2">Sale!</span>` : ""}
                    <button
                       class="position-absolute top-0 end-0 bg-white text-success rounded-circle m-2 p-1 add-to-cart-icon "
                       data-name="${product.name}"
                       data-price="${product.price.replace('$', '')}"
                       data-img="${product.img}"
                       title="Add to Cart">
                       <i class="fa-solid fa-cart-shopping fs-5"></i>
                    </button>
                </div> 
                <p class="mt-2 text-muted small">${product.category}</p>
                <h5 class="font-georgia text-custom-green">${product.name}</h5> 
                <div class="product-rating">
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>  
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                </div> 
                <p class="fw-bold text-secondary">
                   ${product.oldPrice ? `<span class="text-muted text-decoration-line-through me-2">${product.oldPrice}</span>` : ""} ${product.price}
                </p>
            </div>
        </div>`
    ).join("");

    // Insert all at once (faster & cleaner)
    popularList.innerHTML = popularHTML;
    attachCartButtons();
}

// Show Products and Their Data in shop.html
function displayProducts(products) 
{
    const productList = document.getElementById("product-list");
    const productHTML = products.map(product => `
        <div class="col-md-4 col-sm-4 mb-4">
            <div class="product-card position-relative overflow-hidden">
                <div class="position-relative img-container">
                    <img src="${product.img}" alt="${product.name}" class="w-100 img-wrapper"> 
                    ${product.sale ? `<span class="position-absolute top-0 start-0 bg-light text-dark rounded-pill px-3 py-1 small m-2">Sale!</span>` : ""}
                    <button
                       class="position-absolute top-0 end-0 bg-white text-success rounded-circle m-2 p-1 add-to-cart-icon "
                       data-name="${product.name}" 
                       data-price="${product.price.replace('$', '')}"
                       data-img="${product.img}"
                       title="Add to Cart">
                       <i class="fa-solid fa-cart-shopping fs-5"></i>
                    </button>
                </div> 
                <p class="mt-2 text-muted small">${product.category}</p>
                <h5 class="font-georgia text-custom-green">${product.name}</h5> 
                <div class="product-rating">
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                    <i class="bi bi-star"></i>
                </div> 
                <p class="fw-bold text-secondary">
                ${product.oldPrice ? `<span class="text-muted text-decoration-line-through me-2">${product.oldPrice}</span>` : ""} ${product.price}
            </p>
            </div>
        </div>`
    ).join("");

    // Insert all at once (faster & cleaner)
    productList.innerHTML = productHTML;
    attachCartButtons();
}

// Filter Products Based on Selection
const sortItems = document.getElementById("sort-products");
sortItems.addEventListener("change", (e) => 
{
    const sortValue = e.target.value;
    let sortedProducts = [...allProducts];  // All Elements

    // Sorted By Lowest Price
    if (sortValue === "low") 
    {
        sortedProducts.sort((a, b) => parseFloat(a.price.replace("$", "")) - parseFloat(b.price.replace("$", "")));
    }

    // Sorted by Highest Price
    else if (sortValue === "high") 
    {
        sortedProducts.sort((a, b) => parseFloat(b.price.replace("$", "")) - parseFloat(a.price.replace("$", "")));
    }

    // Sorted by Popularity
    else if (sortValue === "popularity") 
    {
        sortedProducts.sort((a, b) => b.popularity - a.popularity);
    }

    // Sorted By Latest
    else if (sortValue === "latest") 
    {
        sortedProducts.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
    }

    // Sorted By Average rating
    else if (sortValue === "rating") 
    {
        sortedProducts.sort((a, b) => b.rating - a.rating);
    }

    displayProducts(sortedProducts);
});
loadProducts();

// Attach event listeners to Add to Cart buttons
function attachCartButtons() 
{
    document.querySelectorAll(".add-to-cart-icon").forEach(button => 
    {
        button.addEventListener("click", () => 
        {
            const name = button.dataset.name;
            const price = parseFloat(button.dataset.price);
            const img = button.dataset.img;

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) 
            {
                existingItem.quantity += 1;
            } 
            else 
            {
                cart.push({ name, price, img, quantity: 1 });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartCount();
            showAddedMessage(name);
        });
    });
}

// Update cart count in navbar
function updateCartCount() 
{
    const countEl = document.querySelector(".cart-count");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    countEl.textContent = count;
}

// Show a temporary popup/alert when added
function showAddedMessage(name) 
{
    const alert = document.createElement("div");
    alert.className = "position-fixed bottom-0 end-0 m-4 alert alert-success shadow";
    alert.textContent = `${name} added to cart!`;
    document.body.appendChild(alert);

    setTimeout(() => alert.remove(), 3000);
}

//CART POPUP
const cartIcon = document.getElementById("cart-icon");
const cartPopup = document.getElementById("cart-popup");
const closeCart = document.getElementById("close-cart");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");

cartIcon.addEventListener("click", () => 
{
    renderCartItems();
    cartPopup.classList.add("show");
});

closeCart.addEventListener("click", () => 
{
    cartPopup.classList.remove("show");
});


// Render cart items in popup
function renderCartItems() 
{
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) 
    {
        cartItemsContainer.innerHTML = `<p class="text-muted text-center">Your cart is empty.</p>`;
        cartTotalEl.textContent = "$0";
        return;
    }

    let total = 0;
    cart.forEach((item, index) => 
    {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "d-flex justify-content-between align-items-center mb-3 border-bottom pb-2";
        div.innerHTML = `
        <img src="${item.img}" alt="${item.name}" width="50" height="50" class="rounded">
        <div class="flex-grow-1 px-2">
            <h6 class="mb-1 text-custom-green">${item.name}</h6>
            <div class="d-flex align-items-center gap-2">
                <button class="btn btn-sm btn-outline-secondary qty-btn decrease" data-index="${index}">−</button>
                <span class="fw-semibold">${item.quantity}</span>
                <button class="btn btn-sm btn-outline-secondary qty-btn increase" data-index="${index}">+</button>
            </div>
            <small class="text-muted">$${item.price.toFixed(2)} each</small>
        </div>
        <strong class="text-end">$${(item.price * item.quantity).toFixed(2)}</strong>
        <button class="btn btn-sm text-danger remove-item" data-index="${index}">
           <i class="bi bi-trash"></i>
        </button>`;
        cartItemsContainer.appendChild(div);
    });
    cartTotalEl.textContent = `$${total.toFixed(2)}`;

    // Attach event listeners
    document.querySelectorAll(".increase").forEach(btn => 
    {
        btn.addEventListener("click", e => changeQuantity(e.currentTarget.dataset.index, 1));
    });
    document.querySelectorAll(".decrease").forEach(btn => 
    {
        btn.addEventListener("click", e => changeQuantity(e.currentTarget.dataset.index, -1));
    });
    document.querySelectorAll(".remove-item").forEach(btn => 
    {
        btn.addEventListener("click", e => removeCartItem(e.currentTarget.dataset.index));
    });
}

// Change quantity (+ / -) of cart items
function changeQuantity(index, change)
{
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

function removeCartItem(index) 
{
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    renderCartItems();
}

// Popup open/close
cartIcon.addEventListener("click", () => 
{
    renderCartItems();
    cartPopup.classList.add("show");
});
closeCart.addEventListener("click", () => 
{  
    cartPopup.classList.remove("show")
});

// Call loadProducts on page load
window.addEventListener("DOMContentLoaded" , loadProducts);
// Load cart count on page load
updateCartCount();


