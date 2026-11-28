// ===== 1. Get HTML elements =====
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("error-message");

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
// ===== 2. Mock data (TEMPORARY - will be replaced by real API) =====
const mockWeather = {
  name: "Colombo",
  sys: { country: "LK" },
  weather: [{ main: "Clouds", description: "broken clouds", icon: "04d" }],
  main: { temp: 28.4, feels_like: 32.1, humidity: 78, pressure: 1010 },
  wind: { speed: 4.1 },
};

const mockForecast = {
  list: [
    {
      dt: 1795942800,
      dt_txt: "2026-11-29 09:00:00",
      main: { temp: 27.2 },
      weather: [{ description: "few clouds", icon: "02d" }],
    },
    {
      dt: 1795953600,
      dt_txt: "2026-11-29 12:00:00",
      main: { temp: 29.1 },
      weather: [{ description: "light rain", icon: "10d" }],
    },
    {
      dt: 1796040000,
      dt_txt: "2026-11-30 12:00:00",
      main: { temp: 30.4 },
      weather: [{ description: "clear sky", icon: "01d" }],
    },
    {
      dt: 1796126400,
      dt_txt: "2026-12-01 12:00:00",
      main: { temp: 28.7 },
      weather: [{ description: "scattered clouds", icon: "03d" }],
    },
    {
      dt: 1796212800,
      dt_txt: "2026-12-02 12:00:00",
      main: { temp: 27.9 },
      weather: [{ description: "moderate rain", icon: "10d" }],
    },
    {
      dt: 1796299200,
      dt_txt: "2026-12-03 12:00:00",
      main: { temp: 29.5 },
      weather: [{ description: "thunderstorm", icon: "11d" }],
    },
  ],
};
// ===== 3. Helper: build icon URL =====
function getIconUrl(iconCode) {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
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

  weatherIcon.src = getIconUrl(current.icon);
  weatherIcon.alt = current.description;

  temperature.textContent = `${Math.round(data.main.temp)}°C`;
  description.textContent = current.description;

  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed} m/s`;
  pressure.textContent = `${data.main.pressure} hPa`;
  feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;

  weatherCard.classList.remove("hidden");
} // ===== 5. Show 5-day forecast =====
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
    icon.src = getIconUrl(item.weather[0].icon);
    icon.alt = item.weather[0].description;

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
    errorMessage.textContent = message;
    errorMessage.classList.remove("hidden");
    document.body.className = "";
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
  // ===== Get weather data (MOCK - will be replaced by real API) =====
function wait(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }
  
  async function fetchWeatherData(city) {
    await wait(1000);
  
    if (city.toLowerCase() === "xyz") {
      throw new Error("City not found. Please check the spelling.");
    }
  
    return { weather: mockWeather, forecast: mockForecast };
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