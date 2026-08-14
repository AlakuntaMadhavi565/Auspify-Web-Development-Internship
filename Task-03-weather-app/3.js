// ================================
// DOM Elements
// ================================

const cityInput = document.getElementById("cityInput");

const loading = document.getElementById("loading");

const errorMessage =
    document.getElementById("errorMessage");

const errorText =
    document.getElementById("errorText");

const weatherContent =
    document.getElementById("weatherContent");

const cityName =
    document.getElementById("cityName");

const date =
    document.getElementById("date");

const temperature =
    document.getElementById("temperature");

const weatherDescription =
    document.getElementById("weatherDescription");

const weatherIcon =
    document.getElementById("weatherIcon");

const feelsLike =
    document.getElementById("feelsLike");

const humidity =
    document.getElementById("humidity");

const wind =
    document.getElementById("wind");

const pressure =
    document.getElementById("pressure");

const forecastContainer =
    document.getElementById("forecastContainer");


// ================================
// Search on Enter
// ================================

cityInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {

        getWeather();

    }

});


// ================================
// Main Weather Function
// ================================

async function getWeather() {

    const city = cityInput.value.trim();


    if (city === "") {

        showError("Please enter a city name.");

        return;

    }


    showLoading();


    try {

        // ----------------------------
        // Get City Coordinates
        // ----------------------------

        const locationResponse =
            await fetch(
                `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
            );


        if (!locationResponse.ok) {

            throw new Error(
                "Unable to search for the city."
            );

        }


        const locationData =
            await locationResponse.json();


        if (
            !locationData.results ||
            locationData.results.length === 0
        ) {

            throw new Error(
                "City not found. Please check the city name."
            );

        }


        const location =
            locationData.results[0];


        // ----------------------------
        // Get Weather Data
        // ----------------------------

        const weatherResponse =
            await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,pressure_msl,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
            );


        if (!weatherResponse.ok) {

            throw new Error(
                "Unable to get weather information."
            );

        }


        const weatherData =
            await weatherResponse.json();


        // ----------------------------
        // Display Current Weather
        // ----------------------------

        displayCurrentWeather(
            location,
            weatherData
        );


        // ----------------------------
        // Display Forecast
        // ----------------------------

        displayForecast(weatherData);


        weatherContent.classList.remove("hidden");

        errorMessage.classList.add("hidden");

    }

    catch (error) {

        showError(error.message);

    }

    finally {

        loading.classList.add("hidden");

    }

}


// ================================
// Display Current Weather
// ================================

function displayCurrentWeather(
    location,
    data
) {

    const current =
        data.current;


    cityName.textContent =
        `${location.name}, ${location.country}`;


    date.textContent =
        formatDate(current.time);


    temperature.textContent =
        `${Math.round(current.temperature_2m)}°C`;


    feelsLike.textContent =
        `${Math.round(current.apparent_temperature)}°C`;


    humidity.textContent =
        `${current.relative_humidity_2m}%`;


    wind.textContent =
        `${Math.round(current.wind_speed_10m)} km/h`;


    pressure.textContent =
        `${Math.round(current.pressure_msl)} hPa`;


    weatherDescription.textContent =
        getWeatherDescription(
            current.weather_code
        );


    weatherIcon.textContent =
        getWeatherIcon(
            current.weather_code
        );

}


// ================================
// Display 5-Day Forecast
// ================================

function displayForecast(data) {

    forecastContainer.innerHTML = "";


    const daily =
        data.daily;


    for (
        let i = 0;
        i < 5;
        i++
    ) {

        const card =
            document.createElement("div");


        card.className =
            "forecast-card";


        const day =
            formatDay(
                daily.time[i]
            );


        const icon =
            getWeatherIcon(
                daily.weather_code[i]
            );


        const description =
            getWeatherDescription(
                daily.weather_code[i]
            );


        const max =
            Math.round(
                daily.temperature_2m_max[i]
            );


        const min =
            Math.round(
                daily.temperature_2m_min[i]
            );


        card.innerHTML = `

            <p class="forecast-day">
                ${day}
            </p>

            <div class="forecast-icon">
                ${icon}
            </div>

            <p class="forecast-temp">
                ${max}° / ${min}°
            </p>

            <p class="forecast-description">
                ${description}
            </p>

        `;


        forecastContainer.appendChild(card);

    }

}


// ================================
// Weather Code Description
// ================================

function getWeatherDescription(code) {

    const weatherCodes = {

        0: "Clear sky",

        1: "Mainly clear",

        2: "Partly cloudy",

        3: "Overcast",

        45: "Foggy",

        48: "Depositing rime fog",

        51: "Light drizzle",

        53: "Moderate drizzle",

        55: "Dense drizzle",

        61: "Light rain",

        63: "Moderate rain",

        65: "Heavy rain",

        71: "Light snow",

        73: "Moderate snow",

        75: "Heavy snow",

        80: "Light rain showers",

        81: "Moderate rain showers",

        82: "Violent rain showers",

        95: "Thunderstorm",

        96: "Thunderstorm with hail",

        99: "Thunderstorm with heavy hail"

    };


    return weatherCodes[code] ||
        "Unknown weather";

}


// ================================
// Weather Icons
// ================================

function getWeatherIcon(code) {

    if (code === 0) {

        return "☀️";

    }


    if (
        code === 1 ||
        code === 2
    ) {

        return "🌤️";

    }


    if (code === 3) {

        return "☁️";

    }


    if (
        code === 45 ||
        code === 48
    ) {

        return "🌫️";

    }


    if (
        code >= 51 &&
        code <= 67
    ) {

        return "🌧️";

    }


    if (
        code >= 71 &&
        code <= 77
    ) {

        return "❄️";

    }


    if (
        code >= 80 &&
        code <= 82
    ) {

        return "🌦️";

    }


    if (code >= 95) {

        return "⛈️";

    }


    return "🌤️";

}


// ================================
// Format Date
// ================================

function formatDate(dateString) {

    const date =
        new Date(dateString);


    return date.toLocaleDateString(
        "en-IN",
        {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

}


// ================================
// Format Day
// ================================

function formatDay(dateString) {

    const date =
        new Date(dateString);


    return date.toLocaleDateString(
        "en-IN",
        {
            weekday: "short"
        }
    );

}


// ================================
// Loading
// ================================

function showLoading() {

    loading.classList.remove("hidden");

    weatherContent.classList.add("hidden");

    errorMessage.classList.add("hidden");

}


// ================================
// Error
// ================================

function showError(message) {

    loading.classList.add("hidden");

    weatherContent.classList.add("hidden");

    errorMessage.classList.remove("hidden");

    errorText.textContent = message;

}