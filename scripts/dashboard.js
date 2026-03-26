let clients = []; // Using 'clients' consistently

fetch("https://fakestoreapi.com/users")
  .then(res => res.json())
  .then(data => {
    // Transform API data to client format
    clients = data.map(u => ({
      id: u.id,
      name: `${u.name.firstname} ${u.name.lastname}`,
      email: u.email,
      status: Math.random() > 0.5 ? "active" : "inactive",
    }));
    displayClients(clients);
  })
  .catch(err => console.error("Error fetching clients:", err));

function createClient() {
  const nameInput = document.getElementById("nameInput").value.trim();
  const emailInput = document.getElementById("emailInput").value.trim();
  const statusInput = document.getElementById("statusInput").value;

  if (!nameInput || !emailInput) {
    alert("Please enter both name and email.");
    return;
  }

  // Check for duplicate email
  if (clients.some(client => client.email === emailInput)) {
    alert("Email already exists!");
    return;
  }

  const newId = clients.length ? clients[clients.length - 1].id + 1 : 1;
  const newClient = { id: newId, name: nameInput, email: emailInput, status: statusInput };

  clients.push(newClient);

  // Clear form
  document.getElementById("nameInput").value = "";
  document.getElementById("emailInput").value = "";
  document.getElementById("statusInput").value = "active";

  applyFilters();
}

document.getElementById("addBtn").addEventListener("click", createClient);

function displayClients(data) {
  const container = document.getElementById("clients");
  container.innerHTML = ""; 

  if (data.length === 0) {
    container.innerHTML = '<div style="text-align: center; padding: 2rem; color: #888;">No clients found</div>';
    return;
  }

  data.forEach((client, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.status = client.status;
    card.innerHTML = `
      <div class="card-header">
        <strong>${client.name}</strong>
        <span class="status-badge ${client.status}">${client.status.toUpperCase()}</span>
      </div>
      <div class="card-info">
        <div class="email">${client.email}</div>
      </div>
      <div class="buttons">
        <button onclick="editClient(${index})">Edit</button>
        <button onclick="deleteClient(${index})">Delete</button>
      </div>
    `;
    container.appendChild(card);
  });
}

// Filter function
function applyFilters() {
  const searchTerm = document.getElementById("search").value.toLowerCase();
  const statusFilter = document.getElementById("statusFilter").value;
  
  let filtered = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm) || 
                         client.email.toLowerCase().includes(searchTerm);
    const matchesStatus = statusFilter === "all" || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  
  displayClients(filtered);
}

// Event listeners
document.getElementById("search").addEventListener("input", applyFilters);
document.getElementById("statusFilter").addEventListener("change", applyFilters);

// Client management functions
function editClient(index) {
  alert(`Edit client: ${clients[index].name}`);
  // TODO: Implement edit functionality
}

function editClient(index) {
  const client = clients[index];
  const newName = prompt("Enter new name:", client.name);
  const newEmail = prompt("Enter new email:", client.email);
  const newStatus = prompt("Enter status (active/inactive):", client.status);

  if (newName && newEmail && (newStatus === "active" || newStatus === "inactive")) {
    clients[index] = { ...client, name: newName, email: newEmail, status: newStatus };
    applyFilters();
  } else {
    alert("Invalid input. User not updated.");
  }
}

function deleteClient(index) {
  if (confirm(`Delete ${clients[index].name}?`)) {
    clients.splice(index, 1);
    applyFilters();
  }
}