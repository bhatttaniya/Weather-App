const toDay = new Date();
document.getElementById("date").innerText =
    toDay.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

const input = document.getElementById("input");
const button = document.getElementById("button");
const apiKey = "4ed8c89742b6b09b0650ccc307695cc1";

function getWeather(city) {
    document.getElementById("loading").innerText =
        "Loading...";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {
            document.getElementById("loading").innerText = "";

            //agr city glt hui to
            if (data.cod == 404) {
                document.getElementById("loading").innerText = "";
                alert("City not found");
                return;
            }
            document.getElementById("temp").innerText =
                Math.round(data.main.temp) + "°C";


            const description = data.weather[0].description;

            document.getElementById("description").innerText =

                description.charAt(0).toUpperCase() +
                description.slice(1);

            document.getElementById("humidity").innerText =
                data.main.humidity + "%";

            document.getElementById("wind").innerText =
                data.wind.speed + " Km/h";

            document.getElementById("city").innerText =
                data.name;

            document.getElementById("feels-like").innerText =
                Math.round(data.main.feels_like) + "°C";

            document.getElementById("pressure").innerText =
                data.main.pressure + "hpa";

            document.getElementById("visibility").innerText =
                data.visibility / 1000 + "km";

            const sunriseTime = new Date(data.sys.sunrise * 1000).toLocaleTimeString();

            const sunsetTime = new Date(data.sys.sunset * 1000).toLocaleTimeString();

            document.getElementById("sunrise").innerText = sunriseTime;

            document.getElementById("sunset").innerText = sunsetTime;

            const iconCode = data.weather[0].icon;

            document.getElementById("weather-icon").src =
                `https://openweathermap.org/img/wn/${iconCode}@2x.png`;


        });
}
getWeather("Dehradun");
getForecast("Dehradun");

button.addEventListener("click", function () {
    const city = input.value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }
    getWeather(city);
     getForecast(city);
    input.value = "";
});
input.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        const city = input.value.trim();

        if (city === "") {
            alert("Please enter city name");
            return;
        }
        getWeather(city);
        getForecast(city);
        input.value = "";
    }
})

function getForecast(city) {

    fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
        .then(res => res.json())
        .then(data => {

            const forecastContainer = document.getElementById("forecast-cards")
            forecastContainer.innerHTML = "";
            for (let i = 0; i < 40; i += 8) {

                const temp = Math.round(data.list[i].main.temp);

                const date = new Date(data.list[i].dt_txt);

                const description = data.list[i].weather[0].description;
                //description ka first letter capital krne ko 
                const formattedDescription =
                    description.charAt(0).toUpperCase() +
                    description.slice(1);

                const iconCode = data.list[i].weather[0].icon;

                const day = date.toLocaleDateString("en-US", {
                    weekday: "short"
                });

                forecastContainer.innerHTML += `
    <div class = "forecast-card">
    <h4>${day}</h4>
    <img src="https://openweathermap.org/img/wn/${iconCode}@2x.png">
    <p>${temp}°C</p>
    <p>${formattedDescription}</p>
    </div>
    `
            }
        });
}
