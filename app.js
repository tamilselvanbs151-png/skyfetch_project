/**
 * SkyFetch Weather Dashboard
 * Part 3 - Weather + 5 Day Forecast
 */

function WeatherApp(apiKey){

this.apiKey = apiKey;

this.apiUrl = "https://api.openweathermap.org/data/2.5/weather";
this.forecastUrl = "https://api.openweathermap.org/data/2.5/forecast";

this.searchBtn = document.getElementById("search-btn");
this.cityInput = document.getElementById("city-input");
this.weatherDisplay = document.getElementById("weather-display");

this.init();

}


// Initialize App
WeatherApp.prototype.init = function(){

this.searchBtn.addEventListener(
"click",
this.handleSearch.bind(this)
);

this.cityInput.addEventListener("keypress",(e)=>{
if(e.key === "Enter"){
this.handleSearch();
}
});

this.showWelcome();

};


// Welcome Message
WeatherApp.prototype.showWelcome = function(){

this.weatherDisplay.innerHTML = `

<div class="welcome">

<h2>🌤 Welcome to SkyFetch</h2>

<p>Enter a city name to get weather information.</p>

</div>

`;

};


// Handle Search
WeatherApp.prototype.handleSearch = function(){

const city = this.cityInput.value.trim();

if(!city){
this.showError("Please enter a city name");
return;
}

this.getWeather(city);

this.cityInput.value="";

};


// Get Weather
WeatherApp.prototype.getWeather = async function(city){

this.showLoading();

try{

const currentWeather = await axios.get(
`${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric`
);

const forecastData = await axios.get(
`${this.forecastUrl}?q=${city}&appid=${this.apiKey}&units=metric`
);

this.displayWeather(currentWeather.data);

const processed = this.processForecastData(forecastData.data);

this.displayForecast(processed);

}

catch(error){

if(error.response && error.response.status === 404){
this.showError("City not found.");
}
else{
this.showError("Something went wrong.");
}

}

};


// Display Weather
WeatherApp.prototype.displayWeather = function(data){

const city = data.name;
const temp = Math.round(data.main.temp);
const desc = data.weather[0].description;
const icon = data.weather[0].icon;

const iconUrl =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

this.weatherDisplay.innerHTML = `

<div class="weather-info">

<h2>${city}</h2>

<img src="${iconUrl}">

<h3>${temp}°C</h3>

<p>${desc}</p>

</div>

`;

};


// Process Forecast
WeatherApp.prototype.processForecastData = function(data){

const daily = data.list.filter(function(item){
return item.dt_txt.includes("12:00:00");
});

return daily.slice(0,5);

};


// Display Forecast
WeatherApp.prototype.displayForecast = function(days){

const cards = days.map(function(day){

const date = new Date(day.dt * 1000);

const dayName =
date.toLocaleDateString("en-US",{weekday:"short"});

const temp = Math.round(day.main.temp);
const desc = day.weather[0].description;
const icon = day.weather[0].icon;

const iconUrl =
`https://openweathermap.org/img/wn/${icon}@2x.png`;

return `

<div class="forecast-card">

<h4>${dayName}</h4>

<img src="${iconUrl}">

<p>${temp}°C</p>

<p>${desc}</p>

</div>

`;

}).join("");

const section = `

<div class="forecast-section">

<h3>5-Day Forecast</h3>

<div class="forecast-container">

${cards}

</div>

</div>

`;

this.weatherDisplay.innerHTML += section;

};


// Loading
WeatherApp.prototype.showLoading = function(){

this.weatherDisplay.innerHTML = `

<div class="loading">

<p>Loading weather...</p>

</div>

`;

};


// Error
WeatherApp.prototype.showError = function(msg){

this.weatherDisplay.innerHTML = `

<div class="error">

<h3>Error</h3>

<p>${msg}</p>

</div>

`;

};


// Start App
document.addEventListener("DOMContentLoaded", function(){

new WeatherApp("ce895b10e0aa7e3bcda6817eaf144cad");

});