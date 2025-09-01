 
    const API_KEY = '8493c0f41270fca9037ff7b1e1b350df'; 

    function displayWeather(data) {
      const info = document.getElementById("weatherInfo");
      info.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>${data.weather[0].main} - ${data.weather[0].description}</p>
        <p>🌡️ Temp: ${Math.round(data.main.temp)}°C</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>💨 Wind: ${data.wind.speed} m/s</p>
      `;
      document.getElementById("errorMsg").textContent = '';
    }

    function displayError(message) {
      document.getElementById("weatherInfo").innerHTML = '';
      document.getElementById("errorMsg").textContent = message;
    }

    async function getWeatherByCity() {
      const city = document.getElementById("cityInput").value.trim();
      if (!city) {
        displayError("Please enter a city name.");
        return;
      }

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!response.ok) {
          throw new Error("City not found.");
        }
        const data = await response.json();
        displayWeather(data);
      } catch (error) {
        displayError("Error: " + error.message);
      }
    }

    async function getWeatherByLocation() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          try {
            const response = await fetch(
              `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
            );
            const data = await response.json();
            displayWeather(data);
          } catch (error) {
            displayError("Could not get location-based weather.");
          }
        }, () => {
          displayError("Location access denied.");
        });
      } else {
        displayError("Geolocation not supported by browser.");
      }
    }


    window.onload = getWeatherByLocation;
  