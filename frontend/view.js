async function loadProduct() {
  try {
    const response = await fetch("http://localhost:3030/backend/data.json");
    const data = await response.json();

    // Combine all category arrays
    let allProducts = [];
    for (let category in data) {
      allProducts.push(...data[category]);
    }

    // Find product by id AND name
    const product = allProducts.find(p =>
      p.id.toString() === productId && p.name === productName
    );

    if (product) {
      // Check if product is out of stock
      const outOfStock = product.quantity === 0;

      productDetails.innerHTML = `
        <div class="card mx-auto shadow-lg ${outOfStock ? 'blurred' : ''}" style="max-width: 600px;">
          <img src="${product.image}" class="card-img-top" alt="${product.name}">
          <div class="card-body">
            <h3 class="card-title">${product.name}</h3>
            <h5 class="text-success mb-3">₹${product.price}</h5>
            ${outOfStock ? '<span class="badge bg-danger mb-2">Out of Stock</span>' : ''}
            <p class="card-text">${product.description || "No description available."}</p>
            <a href="search.html" class="btn btn-secondary mt-3">← Back to Products</a>
            <button class="btn btn-success mt-3" 
              ${outOfStock ? 'disabled' : `onclick="addToCart('${encodeURIComponent(product.id)}','${encodeURIComponent(product.name)}','${product.price}')"`}>
              Buy Now
            </button>
          </div>
        </div>
      `;
    } else {
      productDetails.innerHTML = `<p class="text-danger">Product not found.</p>`;
    }

  } catch (error) {
    console.error(error);
    productDetails.innerHTML = `<p class="text-danger">Error loading product data.</p>`;
  }
}
