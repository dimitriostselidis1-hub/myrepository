var images = [
  "images/sneaker.jpg",
  "images/sneaker1.jpg",
  "images/sneaker2.jpg",
  "images/sneaker3.jpg",
];

var currentImage = 0;

var mainImage = document.getElementById("mainImage");
var modalImage = document.getElementById("modalImage");

var links = document.querySelectorAll("nav a");

links.forEach(function (link) {
  link.onclick = function () {
    links.forEach(function (item) {
      item.classList.remove("active");
    });

    link.classList.add("active");
  };
});

function showImage() {
  mainImage.src = images[currentImage];
  modalImage.src = images[currentImage];
}

document.getElementById("nextBtn").onclick = function () {
  currentImage++;

  if (currentImage >= images.length) {
    currentImage = 0;
  }

  showImage();
};

document.getElementById("prevBtn").onclick = function () {
  currentImage--;

  if (currentImage < 0) {
    currentImage = images.length - 1;
  }

  showImage();
};

document.getElementById("modalNext").onclick = function () {
  currentImage++;

  if (currentImage >= images.length) {
    currentImage = 0;
  }

  showImage();
};

document.getElementById("modalPrev").onclick = function () {
  currentImage--;

  if (currentImage < 0) {
    currentImage = images.length - 1;
  }

  showImage();
};

var quantity = 0;
var quantityText = document.getElementById("quantity");

document.getElementById("plus").onclick = function () {
  quantity++;
  quantityText.textContent = quantity;
};

document.getElementById("minus").onclick = function () {
  if (quantity > 0) {
    quantity--;
  }

  quantityText.textContent = quantity;
};

var cartCount = document.getElementById("cartCount");
var cartContent = document.getElementById("cartContent");

var cartQty = 0;

document.getElementById("addBtn").onclick = function () {
  if (quantity === 0) return;

  cartQty = cartQty + quantity;

  cartCount.style.display = "block";
  cartCount.textContent = cartQty;

  var total = 125 * cartQty;

  cartContent.innerHTML =
    "<div class='cart-product'>" +
    "<img src='images/sneaker.jpg' class='cart-product-image'>" +
    "<div class='cart-product-info'>" +
    "<p class='cart-product-title'>Fall Limited Edition Sneakers</p>" +
    "<p class='cart-product-price'>$125.00 x " +
    cartQty +
    " <b>$" +
    total +
    ".00</b></p>" +
    "</div>" +
    "<img src='images/delete.png' class='delete-icon' id='deleteBtn'>" +
    "</div>" +
    "<button class='checkout-btn'>Checkout</button>";

  quantity = 0;
  quantityText.textContent = 0;

  document.getElementById("deleteBtn").onclick = function () {
    cartQty = 0;
    cartContent.innerHTML = "Your cart is empty.";
    cartCount.style.display = "none";
  };
};

var cart = document.getElementById("cart");

document.getElementById("cartBtn").onclick = function () {
  if (cart.style.display === "block") {
    cart.style.display = "none";
  } else {
    cart.style.display = "block";
  }
};

var modal = document.getElementById("modal");

mainImage.onclick = function () {
  if (window.innerWidth > 768) {
    modal.style.display = "flex";
  }
};

document.getElementById("modalClose").onclick = function () {
  modal.style.display = "none";
};

var mobileMenu = document.getElementById("mobileMenu");
var overlay = document.getElementById("overlay");

document.getElementById("menuBtn").onclick = function () {
  mobileMenu.style.left = "0";
  overlay.style.display = "block";
};

document.getElementById("closeMenu").onclick = function () {
  mobileMenu.style.left = "-250px";
  overlay.style.display = "none";
};

overlay.onclick = function () {
  mobileMenu.style.left = "-250px";
  overlay.style.display = "none";
};
