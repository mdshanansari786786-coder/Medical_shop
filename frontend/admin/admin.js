document.addEventListener("DOMContentLoaded", async () => {
  try {
    // 1️⃣ Fetch Products
    const productRes = await fetch("http://localhost:3030/backend/data.json");
    const productData = await productRes.json();

    let totalProducts = 0;
    for (let category in productData) {
      if (Array.isArray(productData[category])) {
        totalProducts += productData[category].length;
      }
    }

    // 2️⃣ Fetch Users
    const userRes = await fetch("http://localhost:3030/user/get_all_users");
    const userData = await userRes.json();
    const totalCustomers = Array.isArray(userData) ? userData.length : 0;

    // 3️⃣ Fetch Orders
    const orderRes = await fetch("http://localhost:3030/orders"); // replace with your orders API
    const orderData = await orderRes.json();
    const totalOrders = Array.isArray(orderData) ? orderData.length : 0;
    const pendingOrders = Array.isArray(orderData)
      ? orderData.filter(order => order.status === "Pending").length
      : 0;

    // 4️⃣ Update Dashboard Cards
    document.getElementById("total-products").textContent = totalProducts;
    document.getElementById("total-orders").textContent = totalOrders;
    document.getElementById("total-customers").textContent = totalCustomers;

    // Optional: Pending orders card (if you have one)
    if (document.getElementById("pending-orders")) {
      document.getElementById("pending-orders").textContent = pendingOrders;
    }

    // 5️⃣ Sales Chart Example (Orders per month)
    const ctx = document.getElementById("salesChart").getContext("2d");
    new Chart(ctx, {
      type: "bar",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
          label: "Orders",
          data: [5, 10, 8, 12, 15, totalOrders], // Example: last month = totalOrders
          backgroundColor: "rgba(54, 162, 235, 0.6)"
        }]
      }
    });

  } catch (err) {
    console.error("Error loading dashboard data:", err);
  }
});
