/* =========================================
   WEATHER.JS: Health Weather Mini App
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    const weatherForm = document.getElementById('weather-form');
    const cityInput = document.getElementById('city-input');
    const weatherResult = document.getElementById('weather-result');
    const weatherTemp = document.getElementById('weather-temp');
    const weatherDesc = document.getElementById('weather-desc');
    const weatherIcon = document.getElementById('weather-icon');
    const weatherSuggestion = document.getElementById('weather-suggestion');

    if (weatherForm) {
        // Load last searched city
        const lastCity = localStorage.getItem('lastCity');
        if (lastCity) {
            cityInput.value = lastCity;
            fetchWeather(lastCity);
        }

        weatherForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const city = cityInput.value.trim();
            if (city) {
                fetchWeather(city);
            }
        });
    }

    async function fetchWeather(city) {
        try {
            weatherResult.style.display = 'block';
            weatherTemp.textContent = 'Loading...';
            weatherDesc.textContent = '';
            weatherSuggestion.textContent = '';
            
            // Note: Since no free geocoding API key is provided for OpenWeatherMap,
            // we will use the open-source Open-Meteo API.
            // First we need to get coordinates for the city (using geocoding-api.open-meteo.com)
            const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
            const geoData = await geoRes.json();
            
            if (!geoData.results || geoData.results.length === 0) {
                weatherTemp.textContent = 'City not found';
                return;
            }

            const { latitude, longitude, name } = geoData.results[0];
            
            // Save successful city search
            localStorage.setItem('lastCity', name);

            // Fetch current weather
            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
            const weatherData = await weatherRes.json();

            const current = weatherData.current_weather;
            const temp = current.temperature;
            const code = current.weathercode;
            
            weatherTemp.textContent = `${temp}°C`;
            
            // Map WMO Weather codes to descriptions and icons
            let desc = 'Clear';
            let iconClass = 'fa-solid fa-sun';
            let isGoodForOutdoor = true;

            if (code >= 1 && code <= 3) {
                desc = 'Partly Cloudy';
                iconClass = 'fa-solid fa-cloud-sun';
            } else if (code >= 45 && code <= 48) {
                desc = 'Foggy';
                iconClass = 'fa-solid fa-smog';
                isGoodForOutdoor = false;
            } else if (code >= 51 && code <= 67) {
                desc = 'Rainy';
                iconClass = 'fa-solid fa-cloud-rain';
                isGoodForOutdoor = false;
            } else if (code >= 71 && code <= 77) {
                desc = 'Snowy';
                iconClass = 'fa-solid fa-snowflake';
                isGoodForOutdoor = false;
            } else if (code >= 80 && code <= 99) {
                desc = 'Stormy';
                iconClass = 'fa-solid fa-cloud-bolt';
                isGoodForOutdoor = false;
            }

            weatherDesc.textContent = `${name} - ${desc}`;
            weatherIcon.className = iconClass;

            if (isGoodForOutdoor && temp > 10 && temp < 35) {
                weatherSuggestion.textContent = "Great weather! Perfect for an outdoor run or cycling.";
            } else if (temp <= 10) {
                weatherSuggestion.textContent = "It's cold outside. Consider an indoor workout like gym or yoga.";
            } else if (temp >= 35) {
                weatherSuggestion.textContent = "It's very hot. Stay hydrated, maybe do an indoor HIIT session.";
            } else {
                weatherSuggestion.textContent = "Weather is tricky. Indoor strength training recommended.";
            }

        } catch (error) {
            console.error(error);
            weatherTemp.textContent = 'Error fetching data';
        }
    }
});
