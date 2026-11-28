// ===== 1. Get HTML elements =====
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");
const errorText = document.getElementById("error-text");
const weatherCard = document.getElementById("weather-card");
const cityName = document.getElementById("city-name");
const weatherDate = document.getElementById("weather-date");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const feelsLike = document.getElementById("feels-like");

const forecastSection = document.getElementById("forecast-section");
const forecastContainer = document.getElementById("forecast-container");
// ===== 2. API settings =====
const API_KEY = "9dbaa241d662f08068d8f6ea86757e9a";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// ===== 3. Weather icons =====
const ICON_BASE =
  "https://cdn.jsdelivr.net/npm/@bybas/weather-icons@2.0.0/production/fill/all";

const iconMap = {
  "01d": "clear-day",
  "01n": "clear-night",
  "02d": "partly-cloudy-day",
  "02n": "partly-cloudy-night",
  "03d": "cloudy",
  "03n": "cloudy",
  "04d": "overcast",
  "04n": "overcast",
  "09d": "drizzle",
  "09n": "drizzle",
  "10d": "rain",
  "10n": "rain",
  "11d": "thunderstorms",
  "11n": "thunderstorms",
  "13d": "snow",
  "13n": "snow",
  "50d": "mist",
  "50n": "mist",
};

function getOwmIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

function setWeatherIcon(img, iconCode, altText) {
  const name = iconMap[iconCode];

  img.alt = altText;
  img.onerror = function () {
    img.onerror = null;
    img.src = getOwmIconUrl(iconCode);
  };

  if (name) {
    img.src = `${ICON_BASE}/${name}.svg`;
  } else {
    img.src = getOwmIconUrl(iconCode);
  }
}
// ===== 4. Show current weather =====
function displayWeather(data) {
  const current = data.weather[0];

  cityName.textContent = `${data.name}, ${data.sys.country}`;
  weatherDate.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  setWeatherIcon(weatherIcon, current.icon, current.description);

  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  description.textContent = current.description;

  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed} m/s`;
  pressure.textContent = `${data.main.pressure} hPa`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

  weatherCard.classList.remove("hidden");
}

// ===== 5. Show 5-day forecast =====
function displayForecast(data) {
  const dailyItems = data.list.filter(function (item) {
    return item.dt_txt.includes("12:00:00");
  });

  const cards = dailyItems.map(function (item) {
    const card = document.createElement("div");
    card.className = "forecast-card";

    const day = document.createElement("p");
    day.className = "forecast-day";
    day.textContent = new Date(item.dt * 1000).toLocaleDateString("en-US", {
      weekday: "short",
    });

    const icon = document.createElement("img");
    setWeatherIcon(icon, item.weather[0].icon, item.weather[0].description);

    const temp = document.createElement("p");
    temp.className = "forecast-temp";
    temp.textContent = `${Math.round(item.main.temp)}°C`;

    const desc = document.createElement("p");
    desc.className = "forecast-desc";
    desc.textContent = item.weather[0].description;

    card.appendChild(day);
    card.appendChild(icon);
    card.appendChild(temp);
    card.appendChild(desc);

    return card;
  });

  forecastContainer.innerHTML = "";
  cards.forEach(function (card) {
    forecastContainer.appendChild(card);
  });

  forecastSection.classList.remove("hidden");
}
// ===== UI helpers =====
function showLoading() {
  loading.classList.remove("hidden");
  errorMessage.classList.add("hidden");
  weatherCard.classList.add("hidden");
  forecastSection.classList.add("hidden");
}

function hideLoading() {
  loading.classList.add("hidden");
}

function showError(message) {
  errorText.textContent = message;
  errorMessage.classList.remove("hidden");
  document.body.className = "weather-error";
}
// ===== Dynamic background =====
function setBackground(data) {
  const main = data.weather[0].main;
  const icon = data.weather[0].icon;

  let theme = "";

  if (icon.endsWith("n")) {
    theme = "weather-night";
  } else if (main === "Clear") {
    theme = "weather-clear";
  } else if (main === "Clouds") {
    theme = "weather-clouds";
  } else if (main === "Rain" || main === "Drizzle" || main === "Thunderstorm") {
    theme = "weather-rain";
  } else if (main === "Snow") {
    theme = "weather-snow";
  }

  document.body.className = theme;
}

// ===== Get data from the API =====
async function getJson(url) {
  let response;

  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("Network error. Please check your internet connection.");
  }

  if (response.status === 404) {
    throw new Error("City not found. Please check the spelling.");
  }
  if (response.status === 401) {
    throw new Error(
      "Invalid API key. A new key can take up to 2 hours to activate."
    );
  }
  if (!response.ok) {
    throw new Error("Something went wrong. Please try again.");
  }

  return response.json();
}

async function fetchWeatherData(city) {
  const query = `q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`;

  const weather = await getJson(`${BASE_URL}/weather?${query}`);
  const forecast = await getJson(`${BASE_URL}/forecast?${query}`);

  return { weather: weather, forecast: forecast };
}
// ===== 6. Search =====
searchForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (city === "") {
    return;
  }

  showLoading();

  try {
    const data = await fetchWeatherData(city);
    displayWeather(data.weather);
    displayForecast(data.forecast);
    setBackground(data.weather);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
});
