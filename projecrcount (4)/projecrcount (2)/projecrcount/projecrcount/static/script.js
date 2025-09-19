mapboxgl.accessToken = "pk.eyJ1Ijoic3ViaGFtcHJlZXQiLCJhIjoiY2toY2IwejF1MDdodzJxbWRuZHAweDV6aiJ9.Ys8MP5kVTk5P9V2TDvnuDg";

navigator.geolocation.getCurrentPosition(successLocation, errorLocation, {
  enableHighAccuracy: true,
});

function successLocation(position) {
  const userCoords = [position.coords.longitude, position.coords.latitude];
  fetchBestGateAndShowRoute(userCoords);
}

function errorLocation() {
  console.error("Geolocation failed.");
}

async function fetchBestGateAndShowRoute(userCoords) {
  try {
    const countRes = await fetch("http://127.0.0.1:5000/get_counts");
    const locRes = await fetch("http://127.0.0.1:5000/get_gate_locations");
    const counts = await countRes.json();
    const locations = await locRes.json();

    let bestGate = Object.keys(counts).reduce((a, b) =>
      counts[a] < counts[b] ? a : b
    );

    const gateCoords = [
      locations[bestGate].lng,
      locations[bestGate].lat
    ];

    setupMap(userCoords, gateCoords, locations);
  } catch (err) {
    console.error("Error fetching gate data:", err);
  }
}

function setupMap(startCoords, endCoords, allGateLocations = null) {
  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: startCoords,
    zoom: 15,
  });

  const directions = new MapboxDirections({
    accessToken: mapboxgl.accessToken,
    unit: "metric",
    profile: "mapbox/walking",
    interactive: false,
  });

  map.addControl(new mapboxgl.NavigationControl());
  map.addControl(directions, "top-left");

  map.on('load', () => {
    directions.setOrigin(startCoords);
    directions.setDestination(endCoords);

    // Add gate markers
    if (allGateLocations) {
      Object.entries(allGateLocations).forEach(([gate, loc]) => {
        new mapboxgl.Marker({ color: 'red' })
          .setLngLat([loc.lng, loc.lat])
          .setPopup(new mapboxgl.Popup().setHTML(`<strong>Gate ${gate}</strong>`))
          .addTo(map);
      });
    }
  });
}

// Fetch and update gate counts every 2 seconds
function fetchGateCounts() {
  fetch('/get_counts')
    .then(response => response.json())
    .then(data => {
      document.getElementById('gate1-count').innerText = data[1] || 0;
      document.getElementById('gate2-count').innerText = data[2] || 0;
      document.getElementById('gate3-count').innerText = data[3] || 0;
    })
    .catch(err => console.error('Failed to fetch gate counts', err));
}

setInterval(fetchGateCounts, 2000);
fetchGateCounts(); // initial call

async function updateRoute() {
  navigator.geolocation.getCurrentPosition(async position => {
    const userCoords = [position.coords.longitude, position.coords.latitude];
    const selectedGate = document.getElementById("gate-select").value;

    try {
      const countRes = await fetch("http://127.0.0.1:5000/get_counts");
      const locRes = await fetch("http://127.0.0.1:5000/get_gate_locations");
      const counts = await countRes.json();
      const locations = await locRes.json();

      let targetGate = selectedGate;

      if (!targetGate) {
        // Choose least crowded if none selected
        targetGate = Object.keys(counts).reduce((a, b) =>
          counts[a] < counts[b] ? a : b
        );
      }

      const gateCoords = [
        locations[targetGate].lng,
        locations[targetGate].lat
      ];

      setupMap(userCoords, gateCoords, locations);
    } catch (err) {
      console.error("Error fetching gate data:", err);
    }
  }, errorLocation, { enableHighAccuracy: true });
}
