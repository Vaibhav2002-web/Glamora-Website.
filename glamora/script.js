const allProducts = [
  "Lipstick", "Moisturizer", "Eyeliner", "Blush", "Compact Powder",
  "BB Cream", "Makeup Remover", "Shampoo", "Conditioner",
  "Face Wash", "Eyeshadow Pallete", "Perfume", "Foundation",
  "Mascara", "Hair Spray", "Serum", "Lip Balm", "Toner", "Kohl", "Body Lotion"
];

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  let count = 0;
  cart.forEach(item => {
    count += item.quantity || 1;
  });
  document.getElementById('cartCount').innerText = `🛒 ${count}`;
}

function formatImageName(productName) {
  return productName.toLowerCase().replace(/\s+/g, '-') + '.jpg';
}

function renderSection(id, start, end) {
  const container = document.getElementById(id);
  container.innerHTML = '';
  for (let i = start; i < end; i++) {
    const product = allProducts[i % allProducts.length];
    const tag = ['Hot Pick', 'Top Rated', 'Lips', 'Skin', 'Hair'][i % 5];
    const imageName = formatImageName(product);
    const card = `
      <div class="product" onclick="window.location.href='product.html?product=${encodeURIComponent(product)}'">
        <img src="images/${imageName}" alt="${product}" onerror="this.src='https://via.placeholder.com/150x100?text=${product}'">
        <h4>${product}</h4>
        <div class="tags">${tag}</div>
        <div class="price">₹${(i + 1) * 80 + 199}</div>
        <a href="#" class="btn" onclick="event.stopPropagation(); addToCart(event, '${product}', ${(i + 1) * 80 + 199})">Add</a>
      </div>
    `;
    container.innerHTML += card;
  }
}

function filterProducts() {
  const tagCheckboxes = document.querySelectorAll('.filter-box input[type=checkbox]');
  const selectedTags = Array.from(tagCheckboxes).filter(cb => cb.checked).map(cb => cb.value);

  const sortValue = document.querySelector('.filter-box input[name="priceSort"]:checked')?.value;
  const searchValue = document.getElementById('searchInput').value.toLowerCase();

  let filtered = allProducts.filter(p => p.toLowerCase().includes(searchValue));

  // Apply tag filters
  if (selectedTags.includes("Hot Pick")) {
    filtered = filtered.filter(product => (allProducts.indexOf(product) % 5) === 0);
  }
  if (selectedTags.includes("Top Rated")) {
    filtered = filtered.filter(product => (allProducts.indexOf(product) % 5) === 1);
  }

  // Apply price sorting
  if (sortValue === "low") {
    filtered.sort((a, b) => {
      const priceA = (allProducts.indexOf(a) + 1) * 80 + 199;
      const priceB = (allProducts.indexOf(b) + 1) * 80 + 199;
      return priceA - priceB;
    });
  } else if (sortValue === "high") {
    filtered.sort((a, b) => {
      const priceA = (allProducts.indexOf(a) + 1) * 80 + 199;
      const priceB = (allProducts.indexOf(b) + 1) * 80 + 199;
      return priceB - priceA;
    });
  }

  // Render filtered results
  const container = document.getElementById('productList');
  container.innerHTML = '';
  filtered.forEach((product, index) => {
    const tag = ['Hot Pick', 'Top Rated', 'Lips', 'Skin', 'Hair'][index % 5];
    const imageName = formatImageName(product);
    const card = `
      <div class="product" onclick="window.location.href='product.html?product=${encodeURIComponent(product)}'">
        <img src="images/${imageName}" alt="${product}" onerror="this.src='https://via.placeholder.com/150x100?text=${product}'">
        <h4>${product}</h4>
        <div class="tags">${tag}</div>
        <div class="price">₹${(allProducts.indexOf(product) + 1) * 80 + 199}</div>
        <a href="#" class="btn" onclick="event.stopPropagation(); addToCart(event, '${product}', ${(allProducts.indexOf(product) + 1) * 80 + 199})">Add</a>
      </div>
    `;
    container.innerHTML += card;
  });
}

function addToCart(e, name, price) {
  e.preventDefault();
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert('Product added to cart!');
}

function clearAllFilters() {
  const checkboxes = document.querySelectorAll('.filter-box input[type=checkbox]');
  const radios = document.querySelectorAll('.filter-box input[name="priceSort"]');
  checkboxes.forEach(cb => cb.checked = false);
  radios.forEach(rb => rb.checked = false);
  document.getElementById('searchInput').value = '';
  filterProducts();
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderSection('productList', 0, 9);
  renderSection('trending', 9, 18);

  // Bundle redirection
  const bundles = document.querySelectorAll('.bundle-card');
  const validBundles = ["Glow Kit", "Lip Care Bundle", "Eye Essentials"];
  bundles.forEach(card => {
    const title = card.querySelector('h4')?.innerText;
    if (title) {
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        const targetPage = validBundles.includes(title) ? 'bundle.html?bundle=' : 'product.html?product=';
        window.location.href = `${targetPage}${encodeURIComponent(title)}`;
      });
    }
  });

  // Live search
  document.getElementById('searchInput')?.addEventListener('input', filterProducts);
});

function scrollToTrending() {
  const trendingSection = document.getElementById("trending");
  if (trendingSection) {
    trendingSection.scrollIntoView({ behavior: "smooth" });
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const confirmBtn = document.querySelector(".confirm-btn");

  if (confirmBtn) {
    confirmBtn.addEventListener("click", placeOrder);
  }
});

function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
}
