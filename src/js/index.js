const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
const loading = document.getElementById("loading");

/**
 * Returns a weather icon based on the description.
 * @param {string} desc - A string containing a weather description.
 * @returns {string} A string containing a weather icon.
 */
function getWeatherIcon(desc) {
  desc = desc.toLowerCase();
  if (desc.includes("sun") || desc.includes("clear")) return "☀️";
  if (desc.includes("cloud")) return "☁️";
  if (desc.includes("rain") || desc.includes("drizzle")) return "🌧️";
  if (desc.includes("snow")) return "❄️";
  if (desc.includes("storm") || desc.includes("thunder")) return "⛈️";
  return "🌤️";
}

/**
 * Fetches the weather data for a given city.
 * @param {string} city - The city to fetch the weather for.
 * @throws {Error} If there is an error while fetching the data.
 */

function fetchWeather(city) {
  loading.classList.remove("hidden");
  fetch(`https://wttr.in/${city}?format=j1`)
    .then((res) => res.json())
    .then((data) => {
        
      const current = data.current_condition[0];
      document.getElementById("city-name").textContent = city;
      document.getElementById("city-region").textContent = `${
        data.nearest_area[0].region[0].value
      }, ${
        data.nearest_area[0].country[0].value.toLowerCase() === "brazil"
          ? "Brasil"
          : data.nearest_area[0].country[0].value
      }`;

      document.getElementById(
        "temperature"
      ).textContent = `${current.temp_C}°C`;
      document.getElementById(
        "feels-like"
      ).textContent = `Sensação ${current.FeelsLikeC}°`;
      document.getElementById("weather-desc").textContent =
        current.weatherDesc[0].value;
      document.getElementById("weather-icon").textContent = getWeatherIcon(
        current.weatherDesc[0].value
      );
    })
    .catch((err) => {
      console.error(err);
      alert("Erro ao buscar a cidade!");
    })
    .finally(() => loading.classList.add("hidden"));
}


searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});


cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
  }
});

//default city
fetchWeather("Parnaiba");
