const apiUrl = "http://localhost:5000/api/products";
const form = document.getElementById("productForm");
const tableBody = document.getElementById("productTable");
const cancelEditBtn = document.getElementById("cancelEdit");

async function loadProducts() {
  const res = await fetch(apiUrl);
  const products = await res.json();
  renderProducts(products);
}

function renderProducts(products) {
  tableBody.innerHTML = "";
  products.forEach((p) => {
    const row = `
      <tr>
        <td>${p.name}</td>
        <td>₹${p.price}</td>
        <td>${p.category || "-"}</td>
        <td>${p.stock}</td>
        <td><img src="${p.image || ''}" width="50" height="50" class="rounded"></td>
        <td>
          <button class="btn btn-sm btn-warning" onclick="editProduct('${p._id}')">Edit</button>
          <button class="btn btn-sm btn-danger" onclick="deleteProduct('${p._id}')">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const productData = {
    name: form.name.value,
    price: form.price.value,
    category: form.category.value,
    stock: form.stock.value,
    image: form.image.value,
    description: form.description.value,
  };

  const id = document.getElementById("productId").value;
  if (id) {
    await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
  } else {
    await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
  }

  form.reset();
  cancelEditBtn.classList.add("d-none");
  document.getElementById("productId").value = "";
  loadProducts();
});

async function editProduct(id) {
  const res = await fetch(`${apiUrl}`);
  const products = await res.json();
  const p = products.find(item => item._id === id);
  if (!p) return;

  form.name.value = p.name;
  form.price.value = p.price;
  form.category.value = p.category;
  form.stock.value = p.stock;
  form.image.value = p.image;
  form.description.value = p.description;
  document.getElementById("productId").value = id;
  cancelEditBtn.classList.remove("d-none");
}

async function deleteProduct(id) {
  if (confirm("Are you sure you want to delete this product?")) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    loadProducts();
  }
}

cancelEditBtn.addEventListener("click", () => {
  form.reset();
  document.getElementById("productId").value = "";
  cancelEditBtn.classList.add("d-none");
});

loadProducts();
