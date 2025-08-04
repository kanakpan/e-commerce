ScrollReveal().reveal(".div-watches", {
  origin: "bottom",
  distance: "80px",
  duration: 1000,
  interval: 100,
  reset: true,
});

document.addEventListener("DOMContentLoaded", () => {
  // 🍔 MOBILE MENU TOGGLE
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("main-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      menu.classList.toggle("show");
    });
  }

  // 🛒 GLOBAL CART ARRAY
  let cart = [];

  // 🪟 MODAL FUNCTIONS
  function openModal(title, price, image, variantId = "") {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-price").textContent = `₹${price}`;
    document.getElementById("modal-image").src = image;
    if (variantId && document.getElementById("modal-variant-id")) {
      document.getElementById("modal-variant-id").value = variantId;
    }

    const modal = document.getElementById("product-modal");
    modal.dataset.title = title;
    modal.dataset.price = price;
    modal.dataset.image = image;
    modal.style.display = "flex";
  }

  window.addToCart = function () {
    const modal = document.getElementById("product-modal");
    const title = modal.dataset.title;
    const price = parseFloat(modal.dataset.price);
    const image = modal.dataset.image;

    if (!title || !price || !image) {
      alert("Missing product information.");
      return;
    }

    const existing = cart.find((p) => p.title === title);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ title, price, image, qty: 1 });
    }

    showNotification(`${title} added to cart`);
    closeModal();
    renderCart();
  };

  window.closeModal = function () {
    document.getElementById("product-modal").style.display = "none";
  };

  // 🛒 CART DRAWER
  window.openCart = function () {
    document.getElementById("cart-drawer").style.right = "0";
    renderCart();
  };

  window.closeCart = function () {
    const cartDrawer = document.getElementById("cart-drawer");
    const isMobile = window.innerWidth <= 768;
    cartDrawer.style.right = isMobile ? "-100vw" : "-350px";
  };

  // 🧮 RENDER CART + BADGE
  function renderCart() {
    const list = document.getElementById("cart-items");
    const totalEl = document.getElementById("total-price");
    const cartCountEl = document.getElementById("cart-count");

    list.innerHTML = "";
    let total = 0;
    let totalQty = 0;

    cart.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="cart-item">
          <img src="${item.image}" class="cart-item-img">
          <div class="cart-item-details">
            <strong>${item.title}</strong><br>
            ₹${item.price} × ${item.qty}
            <div class="qty-controls st">
              <button onclick="changeQty(${index}, -1)" class="qty-btn">−</button>
              <button onclick="changeQty(${index}, 1)" class="qty-btn">＋</button>
            </div>
          </div>
        </div>`;
      list.appendChild(li);
      total += item.price * item.qty;
      totalQty += item.qty;
    });

    totalEl.textContent = total;
    cartCountEl.textContent = totalQty;
    cartCountEl.style.display = totalQty > 0 ? "inline-block" : "none";
  }

  window.changeQty = function (index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) cart.splice(index, 1);
    renderCart();
  };

  // ✅ Add to cart from product card
  function addToCartFromButton(button) {
    const title = button.dataset.title;
    const image = button.dataset.image;
    const price = parseInt(button.dataset.price);

    if (!title || !image || isNaN(price)) {
      console.warn("Missing product data", button);
      return;
    }

    const existing = cart.find((item) => item.title === title);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ title, image, price, qty: 1 });
    }

    renderCart();
    showNotification(`${title} added to cart`);
  }

  // ✅ Attach add-to-cart handlers for all non-modal buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    if (button.id !== "modal-add-btn") {
      button.addEventListener("click", () => addToCartFromButton(button));
    }
  });

  // 🛍 BUY BUTTONS → OPEN MODAL
  document.querySelectorAll(".cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.dataset.title;
      const price = button.dataset.price;
      const image = button.dataset.image;
      const variantId = button.dataset.variantId || "";

      openModal(title, price, image, variantId);
    });
  });

  // ✅ Confirm Order
  window.confirmOrder = function () {
    if (cart.length === 0) return;
    alert("Order Confirmed! Thank you for shopping 🛒");
    cart = [];
    renderCart();
    closeCart();
  };
});

// ✅ CONTACT FORM
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(contactForm);

    fetch(contactForm.action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    })
      .then(() => {
        document.getElementById("success-message").style.display = "block";
        contactForm.reset();
        setTimeout(() => {
          document.getElementById("success-message").style.display = "none";
        }, 3000);
      })
      .catch(() => {
        alert("Something went wrong. Please try again.");
      });
  });
}

// ✅ TABS
function showTab(tabId, event) {
  const tabPanes = document.querySelectorAll(".tab-pane");
  tabPanes.forEach((pane) => pane.classList.remove("active"));

  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach((btn) => btn.classList.remove("active"));

  document.getElementById(tabId).classList.add("active");
  event.target.classList.add("active");
}

// ✅ TOAST
function showNotification(msg) {
  const note = document.createElement("div");
  note.textContent = msg;
  Object.assign(note.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    background: "#4CAF50",
    color: "white",
    padding: "10px 20px",
    borderRadius: "5px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    zIndex: 9999,
  });
  document.body.appendChild(note);
  setTimeout(() => note.remove(), 2500);
}
