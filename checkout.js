const checkoutItems = document.getElementById("checkout-items");
const totalEl = document.getElementById("checkout-total");
const form = document.getElementById("checkout-form");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCheckout() {
  if (cart.length === 0) {
    checkoutItems.innerHTML = "<p>No items in cart.</p>";
    totalEl.textContent = "0";
    return;
  }

  checkoutItems.innerHTML = cart.map(i => `
    <div class="border p-2 mb-2 bg-gray rounded">
      ${i.title.slice(0,40)}... x ${i.qty} — $${(i.price * i.qty).toFixed(2)}
    </div>
  `).join("");
  
  totalEl.textContent = cart.reduce((s,i)=>s+i.price*i.qty,0).toFixed(2);
}

form.onsubmit = e => {
  e.preventDefault();
  alert("Order placed successfully! 🎉");
  localStorage.removeItem("cart");
  window.location.href = "index.html";
};

renderCheckout();
