// Mock Data
const organizations = [
  {
    name: "Helping Hands Food Bank",
    category: "Food Bank",
    lat: 37.7749,
    lon: -122.4194,
    address: "123 Market St, San Francisco, CA",
    url: "https://maps.google.com?q=Helping+Hands+Food+Bank"
  },
  {
    name: "Shelter Now",
    category: "Shelter",
    lat: 37.7849,
    lon: -122.4094,
    address: "456 Mission St, San Francisco, CA",
    url: "https://maps.google.com?q=Shelter+Now"
  }
];

function initMap(lat, lon) {
  const map = L.map("map").setView([lat, lon], 13);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  L.marker([lat, lon]).addTo(map).bindPopup("You are here").openPopup();

  organizations.forEach(org => {
    L.marker([org.lat, org.lon])
      .addTo(map)
      .bindPopup(`<strong>${org.name}</strong><br>${org.address}`);
  });

  renderOrgList();
}

function renderOrgList() {
  const container = document.getElementById("org-list");
  organizations.forEach(org => {
    const div = document.createElement("div");
    div.className = "org-card";
    div.innerHTML = `
      <h3>${org.name}</h3>
      <p><strong>Category:</strong> ${org.category}</p>
      <p>${org.address}</p>
      <a href="${org.url}" target="_blank">View on Google Maps</a>
    `;
    container.appendChild(div);
  });
}

function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        initMap(position.coords.latitude, position.coords.longitude);
      },
      () => {
        // Default to San Francisco
        initMap(37.7749, -122.4194);
      }
    );
  } else {
    alert("Geolocation is not supported by your browser.");
    initMap(37.7749, -122.4194);
  }
}

window.onload = getLocation;
