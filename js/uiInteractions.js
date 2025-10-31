// uiInteractions.js

// ====================
// DOM ELEMENTS
// ====================
const weatherInfoContainerOverlay = document.querySelector("#weather-info-container-overlay");
const hoursContainer = document.querySelector("#hours");
const currentDay = document.querySelector(".current-day");
const contentContainerOverlay = document.querySelector("#content-container-overlay");
const apiErrorOverlay = document.querySelector("#api-error-overlay");




// ====================
// HANDLERS
// ====================
function showLoadingUI1(){
  // console.log("Show UI Loading");
  contentContainerOverlay.style.display = "none";
  weatherInfoContainerOverlay.style.display = "block";

  //basic weather details
  document.querySelector("#current-temperature-large-print").innerHTML = `&mdash;`;
  document.querySelector("#apparent-temp-value").innerHTML = `&mdash;`;
  document.querySelector("#humidity-value").innerHTML = `&mdash;`;
  document.querySelector("#wind-value").innerHTML = `&mdash;`;
  document.querySelector("#precipitation-value").innerHTML = `&mdash;`


  //daily weather details

  let cardsContainer = document.querySelector(".weather-cards");
  cardsContainer.innerHTML = "";
  let totalDays = 7;
  //create elements and update UI 
  for(let i=0; i<totalDays; i++){
    let weatherCard = document.createElement("div");
  weatherCard.classList.add("weather-card");
    cardsContainer.append(weatherCard);
    }


    //current day details
    currentDay.innerHTML = "&mdash;"
  //hourly data details 
      hoursContainer.innerHTML = "";

   for(let i = 0; i < 7; i++){
      hoursContainer.innerHTML += `
       <div> </div>`
}

}

function hideLoadingUI1(){
// console.log("Hide loading ");
  weatherInfoContainerOverlay.style.display = "none";
  contentContainerOverlay.style.display = "none";
   apiErrorOverlay.style.display = "none"



  
}


function showNoResultsUI(){
  contentContainerOverlay.style.display = "block";
  // console.log("No search result found");
}


function APIErrorUI(){
 apiErrorOverlay.style.display = "flex"
}




// ====================
// EXPORTS
// ====================

export{showLoadingUI1,hideLoadingUI1,showNoResultsUI, APIErrorUI}