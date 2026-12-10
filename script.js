let allProducts = [];
let currentCategory = "全部";

async function loadProducts() {
  const container = document.getElementById("product-list");
  try {
    const response = await fetch("products.json");
    if (!response.ok) throw new Error("無法讀取 products.json");
    allProducts = await response.json();
    applyFilters();
  } catch (error) {
    container.innerHTML = `
      <div class="col-12 text-center text-danger">
        商品資料載入失敗。
      </div>`;
    console.error(error);
  }
}

function applyFilters() {
  const keyword = document.getElementById("search-input").value.trim().toLowerCase();

  const filtered = allProducts.filter((item) => {
    const matchCategory =
      currentCategory === "全部" || item.category === currentCategory;

    const searchableText = [
      item.name || "",
      item.category || "",
      item.desc || ""
    ].join(" ").toLowerCase();

    const matchKeyword = keyword === "" || searchableText.includes(keyword);

    return matchCategory && matchKeyword;
  });

  renderProducts(filtered, keyword);
}

function renderProducts(items, keyword = "") {
  const container = document.getElementById("product-list");
  if (!items.length) {
    container.innerHTML = `
      <div class="col-12 text-center text-muted py-4">
        找不到符合「${keyword || currentCategory}」的商品，試試其他關鍵字或切換分類。
      </div>`;
    return;
  }

  container.innerHTML = items.map((item) => `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 product-card">
        <img src="${item.image}" class="card-img-top product-img" alt="${item.name}" />
        <div class="card-body d-flex flex-column">
          <span class="badge bg-secondary align-self-start mb-2">${item.category}</span>
          <h2 class="h5 card-title fw-bold">${item.name}</h2>
          <p class="card-text text-muted small flex-grow-1">${item.desc}</p>
          <p class="fs-5 fw-bold text-primary mb-3">NT$ ${Number(item.price).toLocaleString()}</p>
          <a href="product.html?id=${item.id}" class="btn btn-outline-primary w-100">
            查看商品介紹
          </a>
        </div>
      </div>
    </div>
  `).join("");
}

document.getElementById("search-input").addEventListener("input", () => {
  applyFilters();
});

document.getElementById("filter-buttons").addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-category]");
  if (!btn) return;

  document.querySelectorAll("#filter-buttons button").forEach((b) => {
    b.classList.remove("btn-dark", "active");
    b.classList.add("btn-outline-dark");
  });
  btn.classList.remove("btn-outline-dark");
  btn.classList.add("btn-dark", "active");

  currentCategory = btn.dataset.category;
  applyFilters();
});

loadProducts();