
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");


const products = [
  {
    id: 1,
    slug: "galaxy-s24-ultra",
    title: "Samsung Galaxy S24 Ultra",
    description: "6.8-inch AMOLED display, Snapdragon 8 Gen 3, 200MP camera.",
    image: "/imges/iphone.png",
    old_price: 1499,
    price_after_sale: 1299,
    currency: "USD"
  },
  {
    id: 2,
    slug: "iphone-15-pro-max",
    title: "Apple iPhone 15 Pro Max",
    description: "A17 Pro chip, titanium design, 48MP camera, long battery life.",
    image: "/imges/iphone.png",
    old_price: 1599,
    price_after_sale: 1499,
    currency: "USD"
  },
  {
    id: 3,
    slug: "macbook-air-m3",
    title: "MacBook Air M3",
    description: "13-inch Retina display, M3 chip, 8GB RAM, 256GB SSD.",
    image: "/imges/iphone.png",
    old_price: 1399,
    price_after_sale: 1249,
    currency: "USD"
  },
  {
    id: 4,
    slug: "lenovo-legion-7",
    title: "Lenovo Legion 7",
    description: "AMD Ryzen 9, RTX 4070, 16GB RAM, 1TB SSD, 16-inch QHD display.",
    image: "/imges/iphone.png",
    old_price: 2199,
    price_after_sale: 1999,
    currency: "USD"
  },
  {
    id: 5,
    slug: "anker-powercore-20000",
    title: "Anker PowerCore 20000mAh Power Bank",
    description: "High-capacity portable charger with fast charging.",
    image: "/imges/iphone.png",
    old_price: 69,
    price_after_sale: 49,
    currency: "USD"
  },
  {
    id: 6,
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise-canceling wireless headphones.",
    image: "/imges/iphone.png",
    old_price: 399,
    price_after_sale: 349,
    currency: "USD"
  },
  {
    id: 7,
    slug: "logitech-mx-master-3s",
    title: "Logitech MX Master 3S Mouse",
    description: "Ergonomic wireless mouse with precision tracking and fast scrolling.",
    image: "/imges/iphone.png",
    old_price: 119,
    price_after_sale: 99,
    currency: "USD"
  },
  {
    id: 8,
    slug: "apple-airpods-pro-2",
    title: "Apple AirPods Pro (2nd Gen)",
    description: "Active noise cancellation, personalized spatial audio, USB-C case.",
    image: "/imges/iphone.png",
    old_price: 299,
    price_after_sale: 269,
    currency: "USD"
  }
];

const cartIndicator = document.querySelector(".cart-indicator");
const productsContainer = document.getElementsByClassName('products-container')[0];
const cartProducts = [];


for(let i =0;i < products.length;i++){
    productsContainer.innerHTML +=` <div class="iphone">

            <img src="${products[i].image}" alt="iphone foto">
            <h3 class="name-size">${products[i].title}</h3>
            <p>${products[i].description}</p>
            <span class="new-price">${products[i].price_after_sale}$</span> <span class="price">${products[i].old_price}$</span>

            
            <div class="btns">
    ${cartProducts.includes(products[i].id)
  ? `<button onclick="removeFromCart(${products[i].id})" class="cart-icon bs-success">Remove from Cart</button>`
  : `<button onclick="addToCart(${products[i].id})" class="cart-icon">Add to Cart</button>`}

                <button onclick="addToCard(${products[i].id})" class="cart-icon">
                </button>

                <button class="hart-icon">
                    <img src="./icons/Favorite.svg" alt="hart icon">
                </button>
            </div>

        </div>`
    
    
}

const addToCart = (id) => {
  cartProducts.push(id);
  renderProducts(products);
  cartIndicator.textContent = cartProducts.length;
};

const removeFromCart = (id) => {
  const index = cartProducts.indexOf(id);
  if (index !== -1) cartProducts.splice(index, 1);
  renderProducts(products);
    cartIndicator.textContent = cartProducts.length;

};



function renderProducts(list) {
  productsContainer.innerHTML = "";

  list.forEach((product) => {
    productsContainer.innerHTML += `
      <div class="iphone">
        <img src="${product.image}" alt="product photo">
        <h3 class="name-size">${product.title}</h3>
        <p>${product.description}</p>
        <span class="new-price">${product.price_after_sale}$</span>
        <span class="price">${product.old_price}$</span>

        <div class="btns">
          ${
            cartProducts.includes(product.id)
              ? `<button onclick="removeFromCart(${product.id})" class="cart-icon">Remove from Cart</button>`
              : `<button onclick="addToCart(${product.id})" class="cart-icon">Add to Cart</button>`
          }

          <button class="hart-icon">
            <img src="./icons/Favorite.svg" alt="hart icon">
          </button>
        </div>
      </div>
    `;
  });
};

const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const filterBtn = document.getElementById("filterBtn");


const searchRegex = /^[a-zA-Z0-9\s]{2,}$/;
const priceRegex = /^\d{2,4}$/;

const errorMsg = document.getElementById("errorMsg");

function showError(msg) {
  errorMsg.innerText = msg;
  errorMsg.style.display = "block";
}

function clearError() {
  errorMsg.innerText = "";
  errorMsg.style.display = "none";
}


searchBtn.addEventListener("click", () => {
  const text = searchInput.value.trim();

 
  if (!searchRegex.test(text)) {
    showError("Search must be at least 2 characters");
    return;
  }

  clearError();

  const filtered = products.filter(product =>
    product.title.toLowerCase().includes(text.toLowerCase()) ||
    product.description.toLowerCase().includes(text.toLowerCase())
  );

  if (filtered.length === 0) {
    showError("No products found.");
  }

  renderProducts(filtered);
});


filterBtn.addEventListener("click", (e) => {
  e.preventDefault(); 

  const minVal = minPriceInput.value.trim();
  const maxVal = maxPriceInput.value.trim();

  if (!minVal && !maxVal) {
    showError("Enter min or max price.");
    return;
  }

  if (minVal && !priceRegex.test(minVal)) {
    showError("Min price must be 2–4 digits.");
    return;
  }

  if (maxVal && !priceRegex.test(maxVal)) {
    showError("Max price must be 2–4 digits.");
    return;
  }

  const min = Number(minVal);
  const max = Number(maxVal);

  if (minVal && maxVal && min > max) {
    showError("Min price cannot be greater than max price.");
    return;
  }

  clearError();

  let filtered = products;

  if (minVal) filtered = filtered.filter(p => p.price_after_sale >= min);
  if (maxVal) filtered = filtered.filter(p => p.price_after_sale <= max);

  if (!filtered.length) {
    showError("No products in this price range.");
    return;
  }

  renderProducts(filtered);
});



searchInput.addEventListener("input", clearError);
minPriceInput.addEventListener("input", clearError);
maxPriceInput.addEventListener("input", clearError);


