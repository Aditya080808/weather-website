const apiKey = "19951428ffe2f83b11c7f6657d4753dd";

async function getWeather() {

    const city =
        document.getElementById("city").value;

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response =
            await fetch(url);

        const data =
            await response.json();

        if(data.cod != 200){

            document.getElementById(
                "weatherResult"
            ).innerHTML =
            "<h3>City Not Found</h3>";

            return;
        }

        document.getElementById(
            "weatherResult"
        ).innerHTML = `

        <h2>${data.name}</h2>

        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

        <h3>${data.main.temp}°C</h3>

        <p>${data.weather[0].description}</p>

        <p>Humidity: ${data.main.humidity}%</p>

        <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    }
    catch(error){
        console.log(error);
    }
}