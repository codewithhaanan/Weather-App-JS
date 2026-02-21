const inputbox = document.querySelector(".input-box");
const searchBtn = document.getElementById("searchBtn");
const weather_img = document.querySelector(".weather-img");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");
const humidity = document.getElementById("humidity");
const wind_speed = document.getElementById("wind-speed");
const location_not_found = document.querySelector(".location-not-found");
const weather_body = document.querySelector(".weather-body");

async function checkWeather(city) {
  const apiKey = "97d7f0a13f34efcf7c08a96d10cfde9a";
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;
  const weatherData = await fetch(`${url}`).then((response) => {
    return response.json();
  });

  if (weatherData.cod === `404`) {
    location_not_found.style.display = "flex";
    weather_body.style.display = "none";

    return;
  }
  location_not_found.style.display = "none";
  weather_body.style.display = "flex";

  temperature.innerHTML = `${Math.round(weatherData.main.temp - 273.15)}°C`;
  description.innerHTML = `${weatherData.weather[0].description}`;
  humidity.innerHTML = `${weatherData.main.humidity}%`;
  wind_speed.innerHTML = `${weatherData.wind.speed}Km/H`;

  console.log(weatherData);
  switch (weatherData.weather[0].main) {
    case "Clouds":
      weather_img.src = "./Assets/cloud.png";
      break;
    case "Clear":
      weather_img.src = "./Assets/clear.png";
      break;
    case "Mist":
      weather_img.src = "./Assets/mist.png";
      break;
    case "Snow":
      weather_img.src = "./Assets/snow.png";
      break;
    case "Rain":
      weather_img.src = "./Assets/rain.png";

      break;
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(inputbox.value);
});
