let clients = [];

// Fetch client data
fetch("https://fakestoreapi.com/users")
  .then(res => res.json())
  .then(data => {
    clients = data.map(u => ({
      id: u.id,
      name: `${u.name.firstname} ${u.name.lastname}`,
      email: u.email,
      status: Math.random() > 0.5 ? "active" : "inactive",
    }));

    updateClientCounts(clients); 
  })
  .catch(err => console.error("Error fetching clients:", err));

function updateClientCounts(data) {
  const total = data.length;
  const active = data.filter(c => c.status === "active").length;
  const inactive = data.filter(c => c.status === "inactive").length;

  document.getElementById('totalClients').textContent = `Total Clients: ${total}`;
  document.getElementById('activeCountHeader').textContent = active;
  document.getElementById('inactiveCountHeader').textContent = inactive;

  document.getElementById('activeCountBar').textContent = active;
  document.getElementById('inactiveCountBar').textContent = inactive;

  const activePercent = total ? (active / total) * 100 : 0;
  const inactivePercent = total ? (inactive / total) * 100 : 0;
  document.getElementById('activeBar').style.width = `${activePercent}%`;
  document.getElementById('inactiveBar').style.width = `${inactivePercent}%`;
}

document.getElementById("statusFilter").addEventListener("change", () => {
  const status = document.getElementById("statusFilter").value;

  const filtered = (status === "all") 
    ? clients 
    : clients.filter(c => c.status === status);

  updateClientCounts(filtered);
});