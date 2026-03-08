const result = document.getElementById("weatherResult")
const historyList = document.getElementById("history")
const consoleBox = document.getElementById("consoleBox")

function log(message){
consoleBox.innerHTML += message + "<br>"
}

loadHistory()

async function getWeather(){

log("Script Start")
log("Fetch Start")

const city = document.getElementById("cityInput").value

try{

const response = await fetch(`https://wttr.in/${city}?format=j1`)

const data = await response.json()

const temp = data.current_condition[0].temp_C
const condition = data.current_condition[0].weatherDesc[0].value
const humidity = data.current_condition[0].humidity

result.innerHTML = `
<p><b>City:</b> ${city}</p>
<p><b>Temperature:</b> ${temp}°C</p>
<p><b>Weather:</b> ${condition}</p>
<p><b>Humidity:</b> ${humidity}%</p>
`

saveCity(city)

log("Fetch Completed")

}catch(error){

result.innerHTML = "City not found"
log("Error fetching data")

}

log("Script End")

}


function saveCity(city){

let cities = JSON.parse(localStorage.getItem("cities")) || []

if(!cities.includes(city)){
cities.push(city)
localStorage.setItem("cities",JSON.stringify(cities))
}

loadHistory()

}

function loadHistory(){

historyList.innerHTML=""

let cities = JSON.parse(localStorage.getItem("cities")) || []

cities.forEach(city=>{

const li=document.createElement("li")

li.innerText=city

li.onclick=()=>{
document.getElementById("cityInput").value=city
getWeather()
}

historyList.appendChild(li)

})

}