const productNameEl = document.getElementById('productName');
const priceEl = document.getElementById('price');
const productIdEl = document.getElementById('productId');
const quantityEl = document.getElementById('quantity');
const payBtn = document.getElementById('payBtn');

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
const productName = urlParams.get('name');
const productPrice = urlParams.get('price');

productNameEl.innerText = decodeURIComponent(productName || "");
priceEl.innerText = productPrice || "0";
productIdEl.value = productId || "";

// ✅ GET TOKEN
const token = localStorage.getItem("token");
console.log("TOKEN =", token); // DEBUG

payBtn.addEventListener('click', async () => {
  const quantity = parseInt(quantityEl.value);

  if (!quantity || quantity <= 0) {
    return alert("Enter valid quantity");
  }

  if (!token) {
    alert("Please login first!");
    window.location.href = "/user/login";
    return;
  }

  try {
    // ✅ CREATE ORDER
    const res = await fetch("http://localhost:3030/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ productId, quantity })
    });

    const order = await res.json();

    if (!res.ok) {
      console.log(order);
      return alert("Order error: " + order.message);
    }

    const options = {
      key: "rzp_test_xxxxxxxxxx", // ✅ only key_id
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,
      name: "Medical Shop",
      description: "Product Purchase",
      handler: async function (response) {
        const verifyRes = await fetch("http://localhost:3030/verify-payment", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token
          },
          body: JSON.stringify(response)
        });

        const data = await verifyRes.json();

        if (data.success) {
          alert("Payment successful!");
        } else {
          alert("Payment verification failed!");
        }
      }
    };

    const rzp = new Razorpay(options);
    rzp.open();

  } catch (err) {
    console.error(err);
    alert("Server error!");
  }
});