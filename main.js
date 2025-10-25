const apiURL = "https://fakestoreapi.com/products";
const productList = document.getElementById("product-list");
const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");

let allProducts = [];

async function loadProducts() {
  const res = await fetch(apiURL);
  allProducts = await res.json();
  displayProducts(allProducts);
}

function displayProducts(products) {
  productList.innerHTML = products
    .map(p => `
      <div class="col-md-3">
        <div class="card h-100">
          <img src="${p.image}" class="card-img-top p-3" height="200" style="object-fit:contain;">
          <div class="card-body text-center">
            <h6 class="card-title">${p.title.slice(0,40)}...</h6>
            <p class="text-success fw-bold">$${p.price}</p>
            <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    `).join("");
}

function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = allProducts.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  existing ? existing.qty++ : cart.push({...item, qty:1});
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart!");
}

priceRange.oninput = () => {
  priceValue.textContent = `$${priceRange.value}`;
  const filtered = allProducts.filter(p => p.price <= priceRange.value);
  displayProducts(filtered);
};

loadProducts();
