const apiKey = "3f7df8caf0495819af7cb8f3c492dcd6";

async function getWeather(city) {
    clearData()
    document.getElementById("errorShow").textContent = " Loading...";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();
        document.getElementById("temperature").textContent = ` ${data.main.temp} °C`;
        document.getElementById("cityname").textContent = data.name;
        document.getElementById("humidity").innerHTML = `Humidity : <b>${data.main.humidity} %</b>`;
        document.getElementById("windSpeed").innerHTML = `Wind Speed : <b>${data.wind.speed} km/h</b>`;
        document.getElementById("condition").textContent = `WeatherCondition : ${data.weather[0].description}`;
        document.getElementById("errorShow").textContent = "";


    } catch (error) {
        document.getElementById("errorShow").textContent = "City not found! Please try again..";
        clearData();
    }
}


function searchWeather() {
    clearData();
    const city = document.getElementById("cityInput").value.trim();
    if (city === "") {
        document.getElementById("errorShow").textContent = "Please enter a city name.";
        return;
    }


    getWeather(city);
}

function clearData() {
    document.getElementById("temperature").textContent = "";
    document.getElementById("cityname").textContent = "";
    document.getElementById("humidity").textContent = "";
    document.getElementById("windSpeed").textContent = "";
    document.getElementById("condition").textContent = "";
}