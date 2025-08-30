// script.js

document.addEventListener("DOMContentLoaded", function() {
  const text = "Snap the Trend. Buy the Style.";
  let index = 0;
  function typeEffect() {
    if (index < text.length) {
      document.getElementById("typing-text").innerHTML += text.charAt(index);
      index++;
      setTimeout(typeEffect, 100);
    }
  }
  typeEffect();
});
// Change product image on color click
function changeColor(element, newImage) {
  const card = element.closest('.product-card');
  const img = card.querySelector('img');
  img.src = newImage;
}
// Cart array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add item to cart
function addToCart(productName, price) {
  // Check if item already in cart
  let existing = cart.find(item => item.name === productName);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name: productName, price: price, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(productName + " added to cart!");
}

// Render cart (for cart.html)
function renderCart() {
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  if (!cartItems || !cartTotal) return; // Not on cart page

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let row = `
      <tr>
        <td>${item.name}</td>
        <td>$${item.price}</td>
        <td>
          <input type="number" value="₹{item.qty}" min="1"
            onchange="updateQty(₹{index}, this.value)">
        </td>
        <td>$${item.price * item.qty}</td>
        <td><button onclick="removeItem(₹{index})">❌</button></td>
      </tr>
    `;
    cartItems.innerHTML += row;
    total += item.price * item.qty;
  });

  cartTotal.innerText = total;
}

// Update quantity
function updateQty(index, qty) {
  cart[index].qty = parseInt(qty);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Remove item
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

// Auto-render if we are on cart page
document.addEventListener("DOMContentLoaded", renderCart);
function updateCartCount() {
  let cartCount = document.getElementById("cart-count");
  if (cartCount) {
    let totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalItems;
  }
}

// Call this whenever cart changes
function addToCart(productName, price) {
  let existing = cart.find(item => item.name === productName);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name: productName, price: price, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(productName + " added to cart!");
  updateCartCount(); // update bubble
}

// Run on every page load
document.getElementById("contactForm").addEventListener("submit", function(event){
    event.preventDefault(); // Prevent default form submission

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Simple mailto link (opens user's email client)
    const mailtoLink = `mailto:your-email@example.com?subject=${encodeURIComponent(subject)}&body=Name: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
    
    window.location.href = mailtoLink;

    // Show a success message
    document.getElementById("responseMsg").innerText = "Your message has been sent!";
    
    // Clear the form
    document.getElementById("contactForm").reset();
});

