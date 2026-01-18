const scenarios = [
  {
    icon: "☀️",
    condition: "Ensolarado",
    temp: 32,
    feels: 35,
    humidity: 40,
    dew: 17,
    wind: 14,
    gust: 22,
    direction: "NE",
    pressure: 1016,
    trend: "↑ Estável",
    uv: 9,
    radiation: 780,
    rain: 3,
    visibility: 20,
    altitude: 780
  },
  {
    icon: "⛅",
    condition: "Parcialmente Nublado",
    temp: 26,
    feels: 27,
    humidity: 58,
    dew: 19,
    wind: 10,
    gust: 16,
    direction: "E",
    pressure: 1012,
    trend: "→ Normal",
    uv: 5,
    radiation: 420,
    rain: 20,
    visibility: 14,
    altitude: 780
  },
  {
    icon: "🌧️",
    condition: "Chuva Moderada",
    temp: 21,
    feels: 20,
    humidity: 88,
    dew: 20,
    wind: 18,
    gust: 30,
    direction: "S",
    pressure: 1007,
    trend: "↓ Instável",
    uv: 2,
    radiation: 160,
    rain: 85,
    visibility: 6,
    altitude: 780
  }
];

function updateDashboard() {
  const d = scenarios[Math.floor(Math.random() * scenarios.length)];

  Object.keys(d).forEach(key => {
    if (document.getElementById(key)) {
      document.getElementById(key).innerText = d[key];
    }
  });

  document.getElementById("icon").innerText = d.icon;

  document.getElementById("lat").innerText =
    (-23 + Math.random()).toFixed(3);

  document.getElementById("lon").innerText =
    (-46 + Math.random()).toFixed(3);

  document.getElementById("time").innerText =
    new Date().toLocaleTimeString();
}

updateDashboard();
setInterval(updateDashboard, 9000);
updateGradient(d.temp);

const hourlyForecast = [
  { hour: "10h", icon: "☀️", temp: 29, rain: 5 },
  { hour: "13h", icon: "⛅", temp: 31, rain: 15 },
  { hour: "16h", icon: "🌧️", temp: 26, rain: 65 },
  { hour: "19h", icon: "🌙", temp: 23, rain: 20 }
];


function renderHourly() {
  const container = document.getElementById("hourly");
  container.innerHTML = "";

  hourlyForecast.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "hour-card animate-in";

    card.style.animationDelay = `${index * 0.08}s`;

    card.innerHTML = `
      <span class="hour">${item.hour}</span>
      <span class="hour-icon">${item.icon}</span>
      <span class="hour-temp">${item.temp}°</span>
      <small class="rain">🌧️ ${item.rain}%</small>
    `;

    container.appendChild(card);
  });
}

renderHourly();
function updateGradient(temp) {
  const app = document.querySelector(".app");

  if (temp >= 30) {
    app.style.background =
      "linear-gradient(160deg, #7c2d12, #431407)";
  } else if (temp >= 22) {
    app.style.background =
      "linear-gradient(160deg, #0f172a, #1e3a8a)";
  } else {
    app.style.background =
      "linear-gradient(160deg, #020617, #0f172a)";
  }
}
