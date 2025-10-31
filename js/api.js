/**
 * 
 * API CALLS
 */
//=======================
//Imports
//=======================
import { showLoadingUI1, hideLoadingUI1,showNoResultsUI,APIErrorUI} from "./uiInteractions.js";



function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


//=======================
//Fetch Basic CIty Coordinates from API
//=======================
async function fetchCityCoordinates(cityName){

  try{
     //UI to show while data is loading
    showLoadingUI1()
    // await sleep(3000);
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1&language=en&format=json`)


    if(!response.ok){
      throw new Error(`Response Status:${response.status}`)
    }
    const data = await response.json();

    //Handle no result cases

    if(!data.results || data.results.length === 0){
      showNoResultsUI();
      return null;
    }

    // contentContainerOverlay.style.display = "none";

    
    // console.log("data", data);

    //Extract latitude, longitude and country
    let latitude = data.results[0].latitude;
    let longitude = data.results[0].longitude;
    let country = data.results[0].country;
    let timezone = data.results[0].timezone;
  // console.log(`From api.js ${latitude}, ${longitude}`);
  return {latitude,longitude,country,timezone}
    
  }
  catch(error){
    console.error("Network Error", error);
    APIErrorUI()
  }
  


}



//=======================
//Fetch Basic Weather Details from API
//=======================

async function fetchBasicWeatherData(longitude, latitude, temperatureMeasurementUnit, windspeedMeasurementUnit, precipitationMeasurementUnit){


  try {
   
const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&temperature_unit=${temperatureMeasurementUnit}&wind_speed_unit=${windspeedMeasurementUnit}&precipitation_unit=${precipitationMeasurementUnit}&hourly=temperature_2m&hourly=apparent_temperature&hourly=wind_speed_10m&hourly=relative_humidity_2m&hourly=precipitation`)
if(!response.ok){
throw new Error(`Response Status: ${response.status}`)
}

let data = await response.json();
let temperature = data.hourly.temperature_2m[0];
let apparentTemperature = data.hourly.apparent_temperature[0];
let humidity = data.hourly.relative_humidity_2m[0];
let wind = data.hourly.wind_speed_10m[0];
let precipitation = data.hourly.precipitation[0];

return{temperature,apparentTemperature, humidity, wind, precipitation}
    
  } catch (error) {
      console.error(error.message);

  }
  

}


//=======================
//Fetch Daily Weather Details from API
//=======================

//=======================
// Fetch Daily Forecast Data
//=======================
async function fetchDailyForecastData(longitude, latitude, temperatureMeasurementUnit ) {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_min,temperature_2m_max,weather_code&temperature_unit=${temperatureMeasurementUnit}`
    );

    if (!response.ok) throw new Error(`Response Status: ${response.status}`);

    const data = await response.json();
    return data.daily;
  } catch (error) {
    console.error(error.message);
  }
}

//=======================
// Fetch Hourly Forecast Data
//=======================
async function fetchHourlyForecastData(longitude, latitude, dateString, temperatureMeasurementUnit ) {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,precipitation,weather_code,is_day&current=temperature_2m&start_date=${dateString}&end_date=${dateString}&timezone=auto&temperature_unit=${temperatureMeasurementUnit}`;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Response Status: ${response.status}`);

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error.message);
  }
  finally{
    hideLoadingUI1();
  }
}


export {fetchCityCoordinates,fetchBasicWeatherData,fetchDailyForecastData,fetchHourlyForecastData}