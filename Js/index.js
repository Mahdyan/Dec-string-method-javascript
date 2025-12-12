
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
const productsContainer = document.getElementsByClassName('products-container')[0];

let i =0;
while(i < products.length){
    productsContainer.innerHTML +=` <div class="iphone">

            <img src="${products[i].image}" alt="iphone foto">
            <h3 class="name-size">${products[i].title}</h3>
            <p>${products[i].description}</p>
            <span class="new-price">${products[i].price_after_sale}$</span> <span class="price">${products[i].old_price}$</span>

            
            <div class="btns">
                <button class="cart-icon">
                    <img src="./icons/Bag_alt.svg" alt="cart icon"> <span>Add to Cart</span>
                </button>

                <button class="hart-icon">
                    <img src="./icons/Favorite.svg" alt="hart icon">
                </button>
            </div>

        </div>`
    i+=1;
    
}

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
          <button class="cart-icon">
            <img src="./icons/Bag_alt.svg" alt="cart icon"> <span>Add to Cart</span>
          </button>

          <button class="hart-icon">
            <img src="./icons/Favorite.svg" alt="hart icon">
          </button>
        </div>
      </div>
    `;
  });
}

searchBtn.addEventListener("click", () => {
  const text = searchInput.value.toLowerCase();

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(text) ||
    p.description.toLowerCase().includes(text)
  );

  renderProducts(filtered);
});

const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const filterBtn = document.getElementById("filterBtn");

filterBtn.addEventListener("click", () => {
  const min = Number(minPriceInput.value);
  const max = Number(maxPriceInput.value);

  let filtered = products;

  if (!isNaN(min) && min > 0) {
    filtered = filtered.filter(p => p.price_after_sale >= min);
  }

  if (!isNaN(max) && max > 0) {
    filtered = filtered.filter(p => p.price_after_sale <= max);
  }

  renderProducts(filtered);
});
