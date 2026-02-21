function getWeather() {

    const city = document.getElementById("city").value.trim();

    if (city === "") {
        document.getElementById("weather-result").innerHTML = "Please enter a city name";
        return;
    }

    const apiKey = "7a9b16c022414ca44720c5668685a052";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {

            if (data.cod !== 200) {
                document.getElementById("weather-result").innerHTML = "City not found or API issue";
                return;
            }

            document.getElementById("weather-result").innerHTML = `
                <p><b>City:</b> ${data.name}</p>
                <p><b>Temperature:</b> ${data.main.temp} °C</p>
                <p><b>Weather:</b> ${data.weather[0].description}</p>
            `;
        })
        .catch(error => {
            document.getElementById("weather-result").innerHTML = "Network error";
        });
}
