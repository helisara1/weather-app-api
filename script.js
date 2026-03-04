const WEATHER_API_KEY = "b76023d35ed31c94d5a0d7225fd646ab"; 
const UNSPLASH_KEY = "X5dLxgtd3K5g1J8TV4pKpuoO8aRvJYAw_SuqcaTC7F8";


const weatherResult = document.getElementById("weatherResult");
const forecastResult = document.getElementById("forecastResult");

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const citySuggestions = document.getElementById("citySuggestions");
const unitToggle = document.getElementById("unitToggle");
const darkToggle = document.getElementById("darkModeToggle");

let isCelsius = true;
let currentCity = "";

/* WEATHER ICONS */

const weatherIcons = {
Clear:"☀️",
Clouds:"☁️",
Rain:"🌧️",
Drizzle:"🌦️",
Thunderstorm:"⛈️",
Snow:"❄️",
Mist:"🌫️",
Fog:"🌫️"
};

/* DARK MODE */

darkToggle.onclick = ()=>{
document.body.classList.toggle("dark-mode");
};
cityInput.addEventListener("input", debounce(async (e) => {

const query = e.target.value.trim();

if(query.length > 2){
fetchCitySuggestions(query);
}else{
citySuggestions.innerHTML="";
}

},300));
/* UNIT SWITCH */

unitToggle.onclick = ()=>{
isCelsius=!isCelsius;
if(currentCity) getWeatherByCity(currentCity);
};

/* ENTER KEY SEARCH */

cityInput.addEventListener("keypress",(e)=>{
if(e.key==="Enter"){
triggerWeatherSearch(cityInput.value);
}
});

/* BUTTON SEARCH */

searchBtn.onclick=()=>{
triggerWeatherSearch(cityInput.value);
};

/* LOCATION WEATHER */

locationBtn.onclick=()=>{
navigator.geolocation.getCurrentPosition((pos)=>{

const lat=pos.coords.latitude;
const lon=pos.coords.longitude;

getWeatherByCoords(lat,lon);
getForecastByCoords(lat,lon);

});
};

/* SEARCH FUNCTION */

function triggerWeatherSearch(city){

if(!city) return;

currentCity=city;

localStorage.setItem("lastCity",city);

weatherResult.innerHTML=`<div class="loader"></div>`;
forecastResult.innerHTML="";

getWeatherByCity(city);
getForecastByCity(city);

}

/* WEATHER BY CITY */

async function getWeatherByCity(city){

const unit=isCelsius?"metric":"imperial";

const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${WEATHER_API_KEY}`;

fetchWeather(url);

}
async function fetchCitySuggestions(query){

const url=`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${WEATHER_API_KEY}`;

try{

const response=await fetch(url);

const cities=await response.json();

displayCitySuggestions(cities);

}catch(error){

console.error("City fetch error:",error);

}

}
/* WEATHER BY COORDS */

async function getWeatherByCoords(lat,lon){

const unit=isCelsius?"metric":"imperial";

const url=`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${WEATHER_API_KEY}`;

fetchWeather(url);

}

/* FETCH WEATHER */

async function fetchWeather(url){

try{

const res=await fetch(url);
const data=await res.json();

const {name,main,weather,wind}=data;

const icon=weatherIcons[weather[0].main]||"🌍";

const unitSymbol=isCelsius?"°C":"°F";

weatherResult.innerHTML=`

<div class="card">

<h2>${icon} ${name}</h2>

<p>${weather[0].description}</p>

<p><b>Temp:</b> ${main.temp.toFixed(1)}${unitSymbol}</p>

<p><b>Feels:</b> ${main.feels_like.toFixed(1)}${unitSymbol}</p>

<p><b>Humidity:</b> ${main.humidity}%</p>

<p><b>Wind:</b> ${wind.speed} m/s</p>

</div>

`;

updateBackground(weather[0].main);

}catch{

weatherResult.innerHTML=`<p class="error">Weather not found</p>`;

}

}

/* FORECAST */

async function getForecastByCity(city){

const unit=isCelsius?"metric":"imperial";

const url=`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${WEATHER_API_KEY}`;

fetchForecast(url);

}

async function getForecastByCoords(lat,lon){

const unit=isCelsius?"metric":"imperial";

const url=`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${WEATHER_API_KEY}`;

fetchForecast(url);

}
function displayCitySuggestions(cities){

citySuggestions.innerHTML="";

cities.forEach(city=>{

const li=document.createElement("li");

let name=city.name;

if(city.state) name+=`, ${city.state}`;
if(city.country) name+=` (${city.country})`;

li.textContent=name;

li.onclick=()=>{

cityInput.value=city.name;

citySuggestions.innerHTML="";

triggerWeatherSearch(city.name);

};

citySuggestions.appendChild(li);

});

}
async function fetchForecast(url){

try{

const res=await fetch(url);
const data=await res.json();

forecastResult.innerHTML="";

const daily=data.list.filter(i=>i.dt_txt.includes("12:00:00"));

daily.forEach(day=>{

const icon=weatherIcons[day.weather[0].main]||"🌍";

const card=document.createElement("div");

card.className="forecast-card";

card.innerHTML=`

<p>${new Date(day.dt_txt).toLocaleDateString("en",{weekday:"short"})}</p>
<p>${icon}</p>
<p>${Math.round(day.main.temp)}°</p>

`;

forecastResult.appendChild(card);

});

}catch{

forecastResult.innerHTML=`<p class="error">Forecast unavailable</p>`;

}

}
function debounce(func,delay){

let timeout;

return function(...args){

clearTimeout(timeout);

timeout=setTimeout(()=>func.apply(this,args),delay);

};

}
/* BACKGROUND */

async function updateBackground(condition){

let query="weather";

if(condition==="Clear") query="sunny";
if(condition==="Clouds") query="cloudy";
if(condition==="Rain") query="rain";

try{

const res=await fetch(`https://api.unsplash.com/photos/random?query=${query}&client_id=${UNSPLASH_KEY}`);

const data=await res.json();

document.body.style.backgroundImage=`url(${data.urls.full})`;

}catch{}

}

/* LOAD LAST CITY */

window.onload=()=>{

const savedCity=localStorage.getItem("lastCity");

if(savedCity){

cityInput.value=savedCity;

triggerWeatherSearch(savedCity);

}

};