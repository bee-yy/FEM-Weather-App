
unitsDropDown = document.querySelector("#units-drop-down-button");
impericalMeasurements = document.querySelector(".measurement-system-list")
impericalSystem = document.querySelector("#measurements-unit-toggle1");
metricSystem =  document.querySelector("#measurements-unit-toggle2");
list1 = document.querySelector("#list-1");
list2 = document.querySelector("#list-2");


daysDropDown = document.querySelector("#days-drop-down");
currentDay = document.querySelector("#current-day-btn");



currentList = list1;

let isImperical = false;





function handleUnitsDropDown(){
currentList.style.display = currentList.style.display === "none" ? "flex":"none";
// currentList.classList.toggle("show");
}
  
  


function handleMeasurementSystem(){
  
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


  // currentList.classList.toggle("show");

}

function handleDaysDropDown(){
  // daysDropDown.style.display = daysDropDown.style.display === "none"? "block":"none";

  daysDropDown.classList.toggle("hidden");
}




unitsDropDown.addEventListener("click", handleUnitsDropDown)
impericalSystem.addEventListener("click", handleMeasurementSystem)
metricSystem.addEventListener("click", handleMeasurementSystem);
currentDay.addEventListener("click", handleDaysDropDown)

  
