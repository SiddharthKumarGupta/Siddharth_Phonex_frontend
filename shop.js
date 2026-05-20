// 🔐 Check Login
let user = localStorage.getItem("user");

if(!user){
    alert("Please login first!");
    window.location.href = "login.html";
}

// Show logout button text
document.getElementById("loginBtn").innerText = "Logout (" + user + ")";

// 🛒 Load Cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count on page load
document.getElementById("cartCount").innerText = cart.length;

// Add to cart function
function addToCart(productName) {

    let user = localStorage.getItem("user");

    if (!user) {
        alert("⚠ Please login first!");
        window.location.href = "login.html";
        return;
    }

    // 🔁 Always reload cart fresh
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(productName);

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cartCount").innerText = cart.length;

    alert(productName + " added to cart!");
}

// Cart button click
document.getElementById("cartBtn").addEventListener("click", function(e){
    e.preventDefault();
    window.location.href = "cart.html";
});

// Logout button
document.getElementById("loginBtn").addEventListener("click", function(e){
    e.preventDefault();
    localStorage.removeItem("user");
    alert("Logged out!");
    window.location.href = "login.html";
});
      document.querySelectorAll('.wishlist').forEach(icon => {
    icon.addEventListener('click', () => {
      icon.querySelector('i').classList.toggle('fa-regular');
      icon.querySelector('i').classList.toggle('fa-solid');
      icon.querySelector('i').style.color = "#ef4444";
    });
  });

  const toggleBtn = document.getElementById("theme-toggle");

  // Load saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
      toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
      localStorage.setItem("theme", "light");
      toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
  });



        