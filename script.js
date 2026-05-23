const cityInput =
document.getElementById("city-input");

const searchBtn =
document.getElementById("search-btn");

const weatherInfo =
document.getElementById("weather-info");

/* PASTE YOUR API KEY HERE */

const apiKey =
"dfafb6a93679081d1781d3bdfdb37af6";

async function getWeather(city) {

    try {

        weatherInfo.innerHTML =
        "Loading...";

        const response =
        await fetch(

            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

        );

        if (!response.ok) {

            throw new Error(
                "City not found"
            );

        }

        const data =
        await response.json();

        renderWeather(data);

    }

    catch (error) {

        weatherInfo.innerHTML = `
            <p>
                ${error.message}
            </p>
        `;

    }

}

function renderWeather(data) {

    const cityName =
    data.name;

    const temperature =
    data.main.temp;

    const humidity =
    data.main.humidity;

    const windSpeed =
    data.wind.speed;

    const condition =
    data.weather[0].main;

    weatherInfo.innerHTML = `

        <h2>
            ${cityName}
        </h2>

        <p>
            Temperature:
            ${temperature} °C
        </p>

        <p>
            Humidity:
            ${humidity}%
        </p>

        <p>
            Wind Speed:
            ${windSpeed} m/s
        </p>

        <p>
            Condition:
            ${condition}
        </p>

    `;

}

searchBtn.addEventListener(
    "click",
    () => {

        const city =
        cityInput.value.trim();

        if (city !== "") {

            getWeather(city);

        }

    }
);