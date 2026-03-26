     let users = [];
let carts = [];

/* =========================
   FETCH USERS
========================= */
fetch("https://fakestoreapi.com/users")
  .then(res => res.json())
  .then(data => {
    users = data.map(u => ({
      id: u.id,
      name: `${u.name.firstname} ${u.name.lastname}`,
      email: u.email,
    }));
    fetchCarts();
  });

/* =========================
   FETCH CARTS (READ)
========================= */
function fetchCarts() {
  fetch("https://fakestoreapi.com/carts")
    .then(res => res.json())
    .then(data => {
      carts = data.map(c => ({
        id: c.id,
        userId: c.userId,
        totalItems: c.products.length,
        totalQuantity: c.products.reduce((sum, p) => sum + p.quantity, 0),
      }));

      displayOrders(carts);
    });
}

/* =========================
   DISPLAY ORDERS
========================= */
function displayOrders(data) {
  const container = document.getElementById("order-list");
  container.innerHTML = "";

  if (!data.length) {
    container.innerHTML = "<p>No orders found</p>";
    return;
  }

  data.forEach((order, index) => {
    const user = users.find(u => u.id === order.userId);

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
      <div class="order-number">Order #${index + 1}</div>
      <strong>${user ? user.name : "Unknown User"}</strong>
      <div>Email: ${user ? user.email : "-"}</div>
      <div>Total Items: ${order.totalItems}</div>
      <div>Total Quantity: ${order.totalQuantity}</div>
      <div>User ID: ${order.userId}</div>

      <div class="buttons">
        <button onclick="deleteOrder(${index})">Delete</button>
      </div>
    `;

    container.appendChild(div);
  });
}

function filterOrders() {
  const searchValue = document.getElementById("userIdSearch").value.trim();

  let filtered = carts;

  if (searchValue !== "") {
    filtered = carts.filter(order => 
      order.userId.toString().includes(searchValue)
    );
  }

  displayOrders(filtered);
}

document.getElementById("userIdSearch").addEventListener("input", filterOrders);

function deleteOrder(index) {
  if (!confirm("Delete this order?")) return;

  carts.splice(index, 1);
  displayOrders(carts);
}