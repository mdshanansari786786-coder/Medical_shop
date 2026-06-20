// Step 1: Get the product div
let productDiv = document.querySelector(".product");

// Step 2: Function to show products
async function showProducts() {
  // Clear old data
  productDiv.innerHTML = "";

  // Step 3: Load JSON data
  let response = await fetch("http://localhost:3030/backend/data.json");
  let data = await response.json();

  // Step 4: Loop through each category (like Skin Care, Pet Care)
  for (let category in data) {
    let items = data[category];

    // Show category title
    // productDiv.innerHTML += `<h2>${category}</h2>`;

    // Step 5: Show all products in that category
    items.forEach(item => {
      productDiv.innerHTML += `
         <a href="view.html?id=${item.id}&name=${encodeURIComponent(item.name)}"> <div class="col">
            <div class="card h-100">
                <img src="${item.image}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${item.name}</h5>
                    <p class="card-text"><i class="bi bi-currency-rupee"><svg xmlns="http://www.w3.org/2000/svg"
                                width="16" height="16" fill="currentColor" class="bi bi-currency-rupee"
                                viewBox="0 0 16 16">
                                <path
                                    d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z" />
                            </svg></i><b>${item.price}</b></p>
                    <button type="button" class="btn btn-success">ADD</button>
                </div>
            </div>
        </div></a>
      `;
    });
  }
}

// Step 6: Run the function
showProducts();
