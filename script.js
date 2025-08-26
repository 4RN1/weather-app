
const weatherIcon = document.getElementById('weather-icon')
const tempDiv = document.getElementById("temp-div")
const weatherInfo = document.getElementById("weather-info")
const hourlyForecast = document.getElementById("hourly-forecast")

const apiKey = "feeeb16ccd8c42d889a152117252608";

async function getWeather() {
  
  
  const city = document.getElementById('city').value
  if (!city) {
    alert('enter city')
    city.textContent = ""
    return
  }
  
  
  try {
   
   
    let response  = await fetch (
      `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}` );
    

  if (!response.ok) {
    throw new Error('Failed to get response')
    
  }

  const data = await response.json()
  console.log("Weather Data:", data);


  tempDiv.textContent = `🌡️${data.current.temp_c}°C`
  weatherInfo.textContent = data.current.condition.text;

  weatherIcon.src = `https:${data.current.condition.icon}`;
  weatherIcon.style.display="block"
 

} catch (error) {
  alert('Something went wrong')
  tempDiv.textContent = "—";
    weatherInfo.textContent = "Failed to load weather";
}

}