// import {initUIInteractions} from "./uiInteractions.js"
import { fetchCityCoordinates,fetchBasicWeatherData,fetchDailyForecastData ,fetchHourlyForecastData} from "./api.js";


/*
**
* * UI INTERACTIONS
*/

// ====================
// DOM ELEMENTS
// ====================
const unitsDropDown = document.querySelector("#units-drop-down-button");
const impericalSystem = document.querySelector("#measurements-unit-toggle1");
const metricSystem =  document.querySelector("#measurements-unit-toggle2");
const list1 = document.querySelector("#list-1");
const list2 = document.querySelector("#list-2");
let retryButton = document.querySelector("#retry-btn")


const daysDropDown = document.querySelector("#days-drop-down");
const currentDay = document.querySelector("#current-day-btn");
let currentList = list1;

//=======================
//API Parameters / API related stuff
//=======================
//defaults
let cityName = "berlin";
let timeZone = "Europe/Berlin"

let temperatureMeasurementUnit = "celsius";
let windspeedMeasurementUnit  = "kmh";
let precipitationMeasurementUnit = "mm";


const searchBtn = document.querySelector("#search-btn");
const searchInput = document.querySelector("#search-bar");
const date = document.querySelector("#date");
const switchUnitsButton = document.querySelector("#measurements-unit-toggle1");
const searchDropDown =  document.querySelector("#search-drop-down");


let searchList = [];

//Maps
// Mapping Weather Code to Icons
const weatherCodeToIcon = {
  0: "icon-sunny.webp",
  1: "icon-partly-cloudy.webp",
  2: "icon-partly-cloudy.webp",
  3: "icon-overcast.webp",
  45: "icon-fog.webp",
  48: "icon-fog.webp",
  51: "icon-drizzle.webp",
  53: "icon-drizzle.webp",
  55: "icon-drizzle.webp",
  61: "icon-rain.webp",
  63: "icon-rain.webp",
  65: "icon-rain.webp",
  71: "icon-snow.webp",
  73: "icon-snow.webp",
  75: "icon-snow.webp",
  80: "icon-rain.webp",
  81: "icon-rain.webp",
  82: "icon-rain.webp",
  95: "icon-storm.webp",
  96: "icon-storm.webp",
  99: "icon-storm.webp"
};

const daysMap = {
    "Mon": "Monday",
    "Tue": "Tuesday",
    "Wed": "Wednesday",
    "Thu": "Thursday",
    "Fri": "Friday",
    "Sat": "Saturday",
    "Sun": "Sunday"
  }


let dateDateObj = {}
let latitudeValue ;
let longitudeValue ;



// ====================
// HANDLERS
// ====================
 function handleUnitsDropDown(){
currentList.style.display = currentList.style.display === "none" ? "flex":"none";
}
  
async function handleMeasurementSystem(){

  if(list1.style.display === "flex" || list1.style.display===""){
    list1.style.display = "none"
    list2.style.display = "flex"
    currentList = list2;
  }
  else if(list1.style.display === "none")
  {
    
    list1.style.display = "flex"
    list2.style.display = "none";
    currentList = list1; 
  }

  //change units
temperatureMeasurementUnit = temperatureMeasurementUnit === "celsius" ? "fahrenheit" : "celsius";
windspeedMeasurementUnit = windspeedMeasurementUnit === "kmh" ? "mph" : "kmh";
precipitationMeasurementUnit = temperatureMeasurementUnit === "mm" ? "inch" : "mm";

handleSearchInput()

// TODO: update dailyforecast, update hourly forecast
// * Maybe achieve this by getting API fettch functions to take in units in their paraeters
}

function handleDaysDropDown(){
  // daysDropDown.style.display = daysDropDown.style.display === "none"? "block":"none";

  daysDropDown.classList.toggle("hidden");
}




//=======================
//API Parameters / 
//=======================


//=======================
//On DOM Load
//=======================
document.addEventListener("DOMContentLoaded",()=>
  {
    updateDate(timeZone)

  })

//=======================
//Fetch Data From API
//=======================
async function handleSearchInput(){ 

  if(searchInput.value === ""){
    searchDropDown.style.display ="none";
     return;
    }


  //hide sarch drop down
document.querySelector("#search-drop-down").style.display = "none";

  cityName = searchInput.value;
  searchList.push(cityName);

  //update Search List
 updateSearchList(cityName);
  
    //clear input
  searchInput.value = "";

 const cityData = await fetchCityCoordinates(cityName);

 //error handling
 if(!cityData){
  return;
 }

    let {latitude,longitude,country,timezone} = cityData;

  latitudeValue = latitude;
  longitudeValue = longitude;
  
  //update UI date
  updateDate(timezone);
  //update UI cityName
  updateCityName(cityName, country);

//fetch and update basic weather data
const {temperature,apparentTemperature, humidity, wind, precipitation} = await fetchBasicWeatherData(longitude,latitude, temperatureMeasurementUnit, windspeedMeasurementUnit, precipitationMeasurementUnit);

// update UI temperature large print
updateBasicWeatherDetails(temperature,apparentTemperature,humidity,wind,precipitation)


 //fetch daily forecast data
let dataArray = await fetchDailyForecastData(longitude, latitude, temperatureMeasurementUnit);
// console.log(dataArray);

updateDailyForecastUI(dataArray);


//to-do: clear imput after fetchimg and updating data


//=======================
//update UI for date
//=======================
}

function updateDate(timezone){
   let now = new Date();

   let options = {
    weekday:"long",
    month: "short",
    day:"numeric",
    year:"numeric",
    timeZone: timezone
   }

   const formattedDate = now.toLocaleDateString("en-US", options)
   date.textContent = formattedDate;
}

async function handleHourlyForecast(weekDay){
  //get date string
  //call hourly API
//update current day 
  const currentDayText = document.querySelector(".current-day");
  currentDayText.textContent = `${daysMap[weekDay]}`

  
    const data =  await fetchHourlyForecastData(longitudeValue,latitudeValue,dateDateObj[weekDay],temperatureMeasurementUnit);
    // console.log(longitudeValue,latitudeValue,dateDateObj[weekDay]);
    // console.log(data);

    if(!data) return;
    let hourlyTemperatureArray = data.hourly.temperature_2m;
    let timeArray = data.hourly.time;
    let weatherCodeArray = data.hourly.weather_code;

    // console.log(hourlyTemperatureArray, timeArray, weatherCodeArray);
    timeArray = timeArray.map((time) =>{
       return time.split("T")[1]
      })

    //get current hour at the specified longitude and latitude
    let currentHour =  new Date(data.current.time).getHours();

     // * update hourly forecast UI
     updatehourlyForecastUI(currentHour,hourlyTemperatureArray,timeArray,weatherCodeArray)
}

async function handleHourlyForecastDropDown(event){

  // close the dropdown
  handleDaysDropDown();
  // document.querySelector("#days-drop-down").style.display = "none";


  
  let day = event.target.id;
 document.querySelector(".current-day").textContent = daysMap[day];


 //get date string
  //call hourly API
  // console.log("Hello",latitudeValue,longitudeValue);
  if(!longitudeValue && !latitudeValue) return;
    const data =  await fetchHourlyForecastData(longitudeValue,latitudeValue,dateDateObj[day],temperatureMeasurementUnit);

    if(!data) return;
    let hourlyTemperatureArray = data.hourly.temperature_2m;
    let timeArray = data.hourly.time;
    let weatherCodeArray = data.hourly.weather_code;

    // console.log(hourlyTemperatureArray, timeArray, weatherCodeArray);
    timeArray = timeArray.map((time) =>{
       return time.split("T")[1]
      })

    //get current hour at the specified longitude and latitude
    let currentHour = 0;

     // * update hourly forecast UI
     updatehourlyForecastUI(currentHour,hourlyTemperatureArray,timeArray,weatherCodeArray)




}

//=======================
//update UI for city name 
//========================
function updateCityName(cityName, country){

  let capitalizedCityName = cityName.charAt(0).toUpperCase() + cityName.slice(1);
  console.log(capitalizedCityName);
    document.querySelector("#location-name").textContent = `${capitalizedCityName}, ${country}`

}


//=======================
//update search list
//========================
function updateSearchList(cityName){
  let li = document.createElement("li");
  li.textContent = cityName;
  searchDropDown.append(li);
  }
function showSearchList(){
  //show search list if array size is > 0
  if(searchList.length > 0){
    searchDropDown.style.display ="flex";

   
  }


  // make search input equal to selected city name
}

/**
 * Update UI for basic weather Details
 * @param {*} temperature 
 * @param {*} apparentTemperature 
 * @param {*} humidity 
 * @param {*} wind 
 * @param {*} precipitation 
 */
 
//=======================
//update UI for basic weather details
//========================
function updateBasicWeatherDetails(temperature,apparentTemperature,humidity,wind,precipitation)
{
  temperature = Math.round(temperature);
  apparentTemperature = Math.round(apparentTemperature);
  humidity = Math.round(humidity);
  wind = Math.round(wind);
  precipitation = Math.round(precipitation);

  document.querySelector("#current-temperature-large-print").innerHTML = `${temperature} <sup>o</sup>`;
  document.querySelector("#apparent-temp-value").innerHTML = `${apparentTemperature} <sup>o</sup>`;
  document.querySelector("#humidity-value").innerHTML = `${humidity} %`;
  document.querySelector("#wind-value").innerHTML = `${wind} ${windspeedMeasurementUnit}`;
  document.querySelector("#precipitation-value").innerHTML = `${precipitation} ${precipitationMeasurementUnit}`;

}

function updateDailyForecastUI(data){


  let cardsContainer = document.querySelector(".weather-cards");
  cardsContainer.innerHTML = "";

  let totalDays = 7;
  dateDateObj ={};

  
 

  //create elements and update UI 
  for(let i=0; i<totalDays; i++){
    let weatherCard = document.createElement("div");
  weatherCard.classList.add("weather-card");
  let dfDay = document.createElement("p");
  dfDay.id = "df-day"
  dfDay.className = "day text-preset-6";


  let iconWrapper = document.createElement("div");
  iconWrapper.classList.add("weather-icon")
  let temperatureRangeContainer = document.createElement("div");
  temperatureRangeContainer.className ="temperature-range text-preset-7";

    let maxTemp, minTemp;
    let dfDate;
    dfDate = data.time[i];
    
    //get weekday
    const day = getWeekDay(dfDate)
    dfDay.textContent = day;
    dateDateObj[day] = data.time[i];

    //get icon 
    let iconType = weatherCodeToIcon[data.weather_code[i]]
    // console.log(iconType);
    iconWrapper.innerHTML = `<img width="60" height="60" src="./assets/images/${iconType}" alt="${iconType}">`

    //get max temp
    maxTemp = Math.round(data.temperature_2m_max[i]);
    // console.log(maxTemp);
    //get min temp
    minTemp = Math.round(data.temperature_2m_min[i]);
    // console.log(minTemp);
    temperatureRangeContainer.innerHTML = `
           <span class="df-max-temp">${maxTemp}<sup>o</sup></span>  
           <span class="df-min-temp">${minTemp}<sup>o</sup></span>`


    weatherCard.append(dfDay,iconWrapper,temperatureRangeContainer);
    cardsContainer.append(weatherCard);
    }

     //update hourly forecast using current day
  let currentDay = data.time[0];
  handleHourlyForecast(getWeekDay(currentDay));

    // for (const obj in dateDateObj) {
    //   console.log(obj, dateDateObj[obj]);
      
    // }

}

function updatehourlyForecastUI(currentHour,hourlyTemperatureArray,timeArray,weatherCodeArray)
{
const totalHoursEachDay = 24;
  const timeMap = {
    "00:00": "12:00 AM",
    "01:00": "1:00 AM",
    "02:00": "2:00 AM",
    "03:00": "3:00 AM",
    "04:00": "4:00 AM",
    "05:00": "5:00 AM",
    "06:00": "6:00 AM",
    "07:00": "7:00 AM",
    "08:00": "8:00 AM",
    "09:00": "9:00 AM",
    "10:00": "10:00 AM",
    "11:00": "11:00 AM",
    "12:00": "12:00 PM",
    "13:00": "1:00 PM",
    "14:00": "2:00 PM",
    "15:00": "3:00 PM",
    "16:00": "4:00 PM",
    "17:00": "5:00 PM",
    "18:00": "6:00 PM",
    "19:00": "7:00 PM",
    "20:00": "8:00 PM",
    "21:00": "9:00 PM",
    "22:00": "10:00 PM",
    "23:00": "11:00 PM"
  };

  

   let hoursContainer = document.querySelector("#hours");
    // console.log(hoursContainer);

    hoursContainer.innerHTML = "";
     
    for(let i = currentHour; i < totalHoursEachDay; i++){
      hoursContainer.innerHTML += `
       <div>
      <div class="icon-time">
              <img width="40" height="40" src="/assets/images/${weatherCodeToIcon[weatherCodeArray[i]]}" alt="${weatherCodeToIcon[weatherCodeArray[i]]}">
               <span class="text-preset-5-medium">${timeMap[timeArray[i]]}</span>
               </div>
               <span class="text-preset-7">${Math.round(hourlyTemperatureArray[i])}<sup>0</sup></span>
                 </div>`

      // console.log(timeMap[timeArray[i]],hourlyTemperatureArray[i],"Weather Code:",weatherCodeToIcon[weatherCodeArray[i]]);
}
}

function reloadPage(){
  location.reload()
}

//=======================
//HELPER FUNCTIONS
//========================
function getWeekDay(date){
  const ddate = new Date(date + "T00:00Z");
  let weekday = ddate.toLocaleDateString("en-US", {weekday:"short", timeZone: "UTC"})
  // console.log(weekday);
  return weekday;

}



//EVENT LISTENERS
unitsDropDown.addEventListener("click", handleUnitsDropDown)
impericalSystem.addEventListener("click", handleMeasurementSystem)
metricSystem.addEventListener("click", handleMeasurementSystem);
currentDay.addEventListener("click", handleDaysDropDown)


searchBtn.addEventListener("click",handleSearchInput);
//make this screen size related
searchInput.addEventListener("input", () =>{
const mediaQuery = window.matchMedia("(min-width: 768px)");


if(mediaQuery.matches){
showSearchList();
}

  

});
daysDropDown.addEventListener("click", handleHourlyForecastDropDown);

retryButton.addEventListener("click", reloadPage)


