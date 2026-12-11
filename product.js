async function showProduct() {
  const detailBox = document.getElementById("detail");
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    detailBox.innerHTML = `<p>沒有選到商品，<a href="index.html">點這裡回商品列表</a>。</p>`;
    return;
  }

  const res = await fetch("products.json");
  const products = await res.json();
  const item = products.find((p) => p.id === id);

  if (!item) {
    detailBox.innerHTML = `<p>找不到這個商品，<a href="index.html">點這裡回商品列表</a>。</p>`;
    return;
  }

  const specsList = (item.specs || [])
    .map((s) => `<li>${s}</li>`)
    .join("");

const detailImagesHtml = (item.detailImages || [])
    .map(
      (src) => `<img src="${src}" alt="${item.name}" style="max-width: 600px; width: 100%; height: auto;" class="rounded mb-3 d-block mx-auto" />`
    )
    .join("");

  const rows = item.specRows || [];
  const tableBodyHtml = rows.length
    ? rows
        .map(
          ([col1 = "", col2 = "", col3 = ""]) => `
        <tr>
          <td class="spec-col-1">${col1}</td>
          <td class="spec-col-2">${col2}</td>
          <td class="spec-col-3">${col3}</td>
        </tr>
      `
        )
        .join("")
    : `<tr><td colspan="3" class="text-muted text-center">尚無規格表資料</td></tr>`;

  detailBox.innerHTML = `
    <div class="row g-4 align-items-center">
      <div class="col-12 col-md-6">
        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded" />
      </div>
      <div class="col-12 col-md-6">
        <span class="badge bg-secondary mb-2">${item.category}</span>
        <h1 class="h3 fw-bold">${item.name}</h1>
        <p class="fs-4 fw-bold text-primary">NT$ ${Number(item.price).toLocaleString()}</p>
        <p>${item.desc}</p>
        <ul class="ps-3">${specsList}</ul>
        <a href="https://line.me/R/ti/p/@372sowny" target="_blank" rel="noopener noreferrer" class="btn btn-line btn-sm">
        加官方 LINE 詳談
        </a>
      </div>
    </div>

    <div class="mt-5 pt-4 border-top">
      <h2 class="h5 fw-bold mb-3">詳細介紹</h2>
      <p class="text-secondary">${item.detailText || "尚無詳細介紹"}</p>
      ${detailImagesHtml}
    </div>

    <div class="mt-5">
      <h2 class="h5 fw-bold mb-3">商品規格表</h2>
      <div class="table-responsive">
        <table class="table table-bordered spec-table mb-0">
          <thead>
            <tr>
              <th class="spec-col-1">項目</th>
              <th class="spec-col-2"></th>
              <th class="spec-col-3">內容</th>
            </tr>
          </thead>
          <tbody>
            ${tableBodyHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

showProduct();
