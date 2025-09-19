const products = [
  {
    id: 1,
    category: "Điện thoại",
    name: "Điện thoại Samsung Galaxy S23 Ultra",
    description:
      "Màn hình 6.8 inch, Camera 200MP, Pin 5000mAh, Chip Snapdragon 8 Gen 2",
    price: 23990000,
    rating: 4.8,
    image: "/img/s23 ultra.jpg",
  },
  {
    id: 2,
    category: "Laptop",
    name: "Laptop Dell Inspiron 15 5510",
    description: "Intel Core i7, 16GB RAM, 512GB SSD, Màn hình FHD 15.6 inch",
    price: 21990000,
    rating: 4.5,
    image: "/img/1737_laptop_dell_inspiron_5391__core_i5.jpg",
  },
  {
    id: 3,
    category: "Thời trang",
    name: "Áo khoác nam chống nước thời trang",
    description: "Chất liệu vải dù cao cấp, chống gió, phong cách năng động",
    price: 650000,
    rating: 4.2,
    image: "/img/ao khoac.jpg",
  },
  {
    id: 4,
    category: "Đồ gia dụng",
    name: "Máy xay sinh tố Philips HR2056",
    description: "Công suất 350W, cối nhựa 1.25L, lưỡi dao thép không gỉ",
    price: 1190000,
    rating: 4.0,
    image: "/img/may_xay_sinh_to.jpg",
  },
  {
    id: 5,
    category: "Đồ ăn, đồ uống",
    name: "Điện thoại IPhone 14 ProMax",
    description: "Chất lượng tốt cho từng chiếc máy",
    price: 22285000,
    rating: 4.7,
    image:
      "/img/lo-dien-iphone-14-pro-max-mau-hong-nu-tanh-cuc-cool-danh-cho-hoi-chi-em-2-25784j.webp",
  },
  {
    id: 6,
    category: "Sức khỏe",
    name: "Máy đo huyết áp Omron HEM-7121",
    description: "Thao tác đơn giản, đo chính xác, phù hợp sử dụng gia đình",
    price: 820000,
    rating: 4.3,
    image: "/img/may_do_huyet_ap.jpg",
  },
];

let cart = [];

// Elements references
const productsGrid = document.getElementById("productsGrid");
const contentArea = document.getElementById("contentArea");
const contentTitle = document.getElementById("contentTitle");
const categoryMenu = document.getElementById("categoryMenu");
const cartCountElem = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");

// Utility to format price
function formatCurrency(value) {
  return value.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
}

// Render stars for rating
function getStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating - fullStars >= 0.5 ? true : false;
  let starsHtml = "";
  for (let i = 0; i < fullStars; i++) {
    starsHtml += "★";
  }
  if (halfStar) starsHtml += "½";
  return starsHtml;
}

// Clear active state from nav menu items
function clearActiveCategory() {
  categoryMenu
    .querySelectorAll("li")
    .forEach((li) => li.classList.remove("active"));
}

// Render product cards to productsGrid
function renderProducts(productList) {
  productsGrid.innerHTML = "";
  if (productList.length === 0) {
    productsGrid.innerHTML = "<p>Không tìm thấy sản phẩm phù hợp.</p>";
    return;
  }
  productList.forEach((product) => {
    const productElem = document.createElement("div");
    productElem.className = "product-card";
    productElem.setAttribute("tabindex", "0");
    productElem.innerHTML = `
        <img src="${product.image}" alt="Hình ảnh ${
      product.name
    }" class="product-image" loading="lazy" />
        <div class="product-name" title="${product.name}">${product.name}</div>
        <div class="product-description">${product.description}</div>
        <div class="price-rating">
          <div class="product-price">${formatCurrency(product.price)}</div>
          <div class="stars" aria-label="Đánh giá ${
            product.rating
          } sao">${"★".repeat(Math.floor(product.rating))}${
      product.rating % 1 >= 0.5 ? "½" : ""
    }</div>
        </div>
        <button class="add-to-cart" aria-label="Thêm ${
          product.name
        } vào giỏ hàng" onclick="addToCart(${
      product.id
    })">Thêm vào giỏ hàng</button>
      `;
    productsGrid.appendChild(productElem);
  });
}

// Filter products by category and show them dynamically in contentArea
function filterByCategory(categoryName) {
  clearActiveCategory();
  const activeLi = [...categoryMenu.children].find(
    (li) => li.dataset.category === categoryName
  );
  if (activeLi) activeLi.classList.add("active");
  contentTitle.textContent = `Danh mục: ${categoryName}`;
  const filtered = products.filter((p) => p.category === categoryName);
  showProductList(filtered);
}

// Show all products
function resetView() {
  clearActiveCategory();
  contentTitle.textContent = "Sản phẩm nổi bật";
  searchInput.value = "";
  showProductList(products);
}

// Show product list inside content area
function showProductList(productList) {
  // If productsGrid is not inside contentArea, append it
  if (!contentArea.contains(productsGrid)) {
    contentArea.innerHTML = "";
    contentArea.appendChild(productsGrid);
  }
  renderProducts(productList);
}

// Show cart contents inside content area
function showCartDetails() {
  clearActiveCategory();
  contentTitle.textContent = "Giỏ hàng của bạn";
  contentArea.innerHTML = "";

  const cartDiv = document.createElement("div");
  cartDiv.id = "cartDetails";

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Giỏ hàng của bạn đang trống!</p>";
    contentArea.appendChild(cartDiv);
    return;
  }

  // Aggregate product quantities
  const productCounts = {};
  cart.forEach((item) => {
    productCounts[item.id] = (productCounts[item.id] || 0) + 1;
  });

  let totalPrice = 0;

  let listHtml = "<h3>Sản phẩm đã thêm:</h3><ul>";
  for (const id in productCounts) {
    const prod = products.find((p) => p.id == id);
    const count = productCounts[id];
    const subtotal = prod.price * count;
    totalPrice += subtotal;
    listHtml += `<li><strong>${
      prod.name
    }</strong> - Số lượng: ${count} - Tổng: ${formatCurrency(subtotal)}</li>`;
  }
  listHtml += "</ul>";
  const totalHtml = `<div class="cart-total">Tổng cộng: ${formatCurrency(
    totalPrice
  )}</div>`;

  cartDiv.innerHTML = listHtml + totalHtml;

  // Clear cart button
  const clearBtn = document.createElement("button");
  clearBtn.textContent = "Xóa giỏ hàng";
  clearBtn.onclick = () => {
    if (confirm("Bạn có chắc chắn muốn xóa toàn bộ giỏ hàng?")) {
      cart = [];
      updateCartCount();
      showCartDetails();
    }
  };
  cartDiv.appendChild(clearBtn);

  contentArea.appendChild(cartDiv);
}

// Add product to cart
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;
  cart.push(product);
  updateCartCount();
  alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

// Update cart item count display
function updateCartCount() {
  cartCountElem.textContent = cart.length;
}

// Handle search button click or keyboard
function searchProducts() {
  clearActiveCategory();
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    resetView();
    return;
  }
  contentTitle.textContent = `Kết quả tìm kiếm cho: "${query}"`;
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      (p.category && p.category.toLowerCase().includes(query))
  );
  showProductList(filtered);
}

// Open cart view
function openCart() {
  showCartDetails();
}

// Setup nav menu click and keyboard accessibility
categoryMenu.querySelectorAll("li").forEach((li) => {
  li.addEventListener("click", () => {
    filterByCategory(li.dataset.category);
    searchInput.value = "";
  });
  li.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      filterByCategory(li.dataset.category);
      searchInput.value = "";
    }
  });
});

// Setup search input enter key event
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchProducts();
  }
});

// Setup logo click to reset view
document.querySelector(".logo").addEventListener("click", resetView);
document.querySelector(".logo").addEventListener("keydown", (e) => {
  if (e.key === "Enter") resetView();
});

// Setup cart click and keyboard event
document.querySelector(".cart").addEventListener("click", openCart);
document.querySelector(".cart").addEventListener("keydown", (e) => {
  if (e.key === "Enter") openCart();
});

// Initial rendering of all products
resetView();
