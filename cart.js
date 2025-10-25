const cartContainer = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalEl.textContent = "0";
    return;
  }

  cartContainer.innerHTML = cart.map((item, i) => `
    <div class="d-flex align-items-center border p-2 mb-2 rounded bg-gray">
      <img src="${item.image}" width="60" height="60" style="object-fit:contain;">
      <div class="ms-3 flex-grow-1">
        <h6>${item.title.slice(0,40)}...</h6>
        <p class="m-0">$${item.price}</p>
      </div>
      <div>
        <button class="btn btn-sm btn-secondary" onclick="updateQty(${i},-1)">-</button>
        <span class="mx-2">${item.qty}</span>
        <button class="btn btn-sm btn-secondary" onclick="updateQty(${i},1)">+</button>
      </div>
      <button class="btn btn-sm btn-danger ms-3" onclick="removeItem(${i})">🗑️</button>
    </div>
  `).join("");

  totalEl.textContent = cart.reduce((sum, i) => sum + i.price * i.qty, 0).toFixed(2);
}

function updateQty(index, change) {
  cart[index].qty += change;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();
