const apiKey = '7777519b91ab41789a294005250810'; // Your WeatherAPI key

document.getElementById('searchBtn').addEventListener('click', getWeather);

async function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const weatherDiv = document.getElementById('weather');

  if (!city) {
    weatherDiv.innerHTML = '<p id="error">Please enter a city name.</p>';
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('City not found or API error.');

    const data = await response.json();

    weatherDiv.innerHTML = `
      <h2>Weather in ${data.location.name}, ${data.location.region}, ${data.location.country}</h2>
      <p><strong>Temperature:</strong> ${data.current.temp_c} °C</p>
      <p><strong>Condition:</strong> ${data.current.condition.text}</p>
      <img src="${data.current.condition.icon}" alt="Weather icon" />
      <p><strong>Humidity:</strong> ${data.current.humidity}%</p>
      <p><strong>Wind:</strong> ${data.current.wind_kph} kph</p>
      <p><strong>Air Quality Index (AQI):</strong> ${data.current.air_quality['us-epa-index']}</p>
    `;
  } catch (error) {
    weatherDiv.innerHTML = `<p id="error">${error.message}</p>`;
  }
}
