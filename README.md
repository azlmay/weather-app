# Weather Now

A live weather app that shows the current weather and a 5-day forecast
for any city in the world, using the OpenWeatherMap API.

**Live Demo:** [azlmay.github.io/weather-app](https://azlmay.github.io/weather-app/)

![Weather Now - live weather](screenshot/1.png)

![Weather Now - error screen](screenshot/2.png)

Built as part of the **Datheon Full Stack Web Development Internship** (Task 3).

## Features

- **Search any city** to see live weather
- **Current conditions**: temperature, description and an animated weather icon
- **Details**: humidity, wind speed, pressure and "feels like" temperature
- **5-day forecast** cards
- **Dynamic background** that changes for sunny, cloudy, rainy, snowy and night weather
- **Loading spinner** while data is being fetched
- **Friendly error screen** for unknown cities, invalid API keys and network problems
- **Responsive design** for mobile and desktop

## Tech Stack

- HTML5
- CSS3 (Flexbox, CSS Grid, gradients, keyframe animations, glassmorphism)
- JavaScript ES6+ (Fetch API, async/await, try/catch, Array.filter and Array.map)
- [OpenWeatherMap API](https://openweathermap.org/api) (Current Weather + 5 Day / 3 Hour Forecast)
- [Meteocons](https://github.com/basmilius/weather-icons) by Bas Milius (MIT) for animated weather icons

## How to Run Locally

1. Clone this repository:

   ```bash
   git clone https://github.com/azlmay/weather-app.git
   ```

2. Get a free API key from [openweathermap.org](https://openweathermap.org/api).
3. Open `script.js` and replace the value of `API_KEY` with your own key.
4. Open `index.html` with Live Server (or in any browser).

> **Note:** A new OpenWeatherMap key can take up to 2 hours to activate.

## How It Works

- When the user searches, `fetchWeatherData()` calls two endpoints:
  `/weather` (current conditions) and `/forecast` (5 days in 3-hour steps).
- `getJson()` wraps `fetch()` and turns network failures and HTTP errors
  (404, 401) into clear messages.
- The forecast returns 40 entries; `filter()` keeps only the 12:00 entry
  for each day, and `map()` turns each one into a forecast card.
- `setWeatherIcon()` maps OpenWeatherMap icon codes to Meteocons icons,
  and falls back to the original OpenWeatherMap icon if one fails to load.
- `setBackground()` reads the weather type and the icon code
  (codes ending in `n` mean night) to pick a background theme.
- The search runs inside `try / catch / finally`, so the loading spinner
  is always hidden, whether the request succeeds or fails.

## Project Structure

```
weather-app/
├── index.html      # Page structure
├── style.css       # Styles, themes and animations
├── script.js       # API calls and UI logic
├── screenshot/     # README images
└── README.md
```

## Author

**Azlal Ahamed**
