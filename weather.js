<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Weather Forecast</title>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    *{margin:0;padding:0;box-sizing:border-box;font-family:'Segoe UI',sans-serif}
    body{background:linear-gradient(135deg,#1a2980,#26d0ce);min-height:100vh;display:flex;align-items:center;padding:20px}
    .container{max-width:900px;width:100%;background:rgba(255,255,255,0.92);border-radius:20px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,0.2)}
    header{background:#2c3e50;color:white;padding:25px;text-align:center}
    .search{padding:25px;display:flex;justify-content:center;gap:10px}
    #city{padding:14px 20px;width:100%;max-width:400px;border:none;border-radius:50px;font-size:1.1rem;outline:none}
    #search{background:#3498db;color:white;border:none;padding:14px 25px;border-radius:50px;cursor:pointer;font-size:1.1rem}
    .weather{padding:0 30px 30px}
    .current{background:linear-gradient(to right,#3498db,#2c3e50);color:white;border-radius:15px;padding:25px;margin-bottom:25px;text-align:center}
    .forecast{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:15px}
    .day{background:white;border-radius:15px;padding:18px;text-align:center;box-shadow:0 4px 8px rgba(0,0,0,0.1)}
    .error{background:#e74c3c;color:white;padding:15px;border-radius:10px;text-align:center;margin:20px;display:none}
  </style>
</head>
<body>
  <div class="container">
    <header><h1><i class="fas fa-cloud-sun"></i> Weather Forecast</h1></header>
    
    <div class="search">
      <input type="text" id="city" placeholder="Enter city name">
      <button id="search"><i class="fas fa-search"></i></button>
    </div>
    
    <div class="error" id="error">City not found!</div>
    <div class="weather">
      <div class="current" id="current">Enter a city to get weather</div>
      <div class="forecast" id="forecast"></div>
    </div>
  </div>

  <script>
    // WeatherAPI.com key (free tier: 1M calls/month)
    const API_KEY = '91ba6a5b15cd437d8c8134546252509';
    const API_URL = `https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&days=6&q=`;
    
    // DOM elements
    const [city, search, current, forecast, error] = 
      ['city','search','current','forecast','error'].map(id => document.getElementById(id));
    
    // Initialize with user's location
    navigator.geolocation.getCurrentPosition(
      pos => fetchWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
      () => fetchWeather('London')
    );
    
    // Event handlers
    search.onclick = () => fetchWeather(city.value);
    city.onkeypress = e => e.key === 'Enter' && fetchWeather(city.value);
    
    // Fetch weather data
    async function fetchWeather(query) {
      try {
        error.style.display = 'none';
        const res = await fetch(API_URL + encodeURIComponent(query));
        if (!res.ok) throw new Error();
        const {location, current: c, forecast: {forecastday}} = await res.json();
        
        // Current weather
        current.innerHTML = `
          <div>${location.name}, ${location.country}</div>
          <div style="font-size:3rem;margin:10px 0">${Math.round(c.temp_c)}°C</div>
          <div>${c.condition.text}</div>
          <div style="margin-top:15px">
            <i class="fas fa-wind"></i> ${c.wind_kph} km/h • 
            <i class="fas fa-tint"></i> ${c.humidity}%
          </div>
        `;
        
        // Forecast (next 5 days)
        forecast.innerHTML = forecastday.slice(1).map(day => `
          <div class="day">
            <div>${new Date(day.date).toLocaleDateString('en-US',{weekday:'short'})}</div>
            ${getIcon(day.day.condition.code)}
            <div style="margin:8px 0">
              <span style="font-weight:bold">${Math.round(day.day.maxtemp_c)}°</span> | 
              ${Math.round(day.day.mintemp_c)}°
            </div>
          </div>
        `).join('');
        
      } catch {
        error.style.display = 'block';
        current.innerHTML = 'Failed to load weather. Try again.';
        forecast.innerHTML = '';
      }
    }
    
    // Weather icons
    const icons = {
      1000:'<i class="fas fa-sun"></i>',1003:'<i class="fas fa-cloud-sun"></i>',1006:'<i class="fas fa-cloud"></i>',
      1009:'<i class="fas fa-cloud"></i>',1030:'<i class="fas fa-smog"></i>',1063:'<i class="fas fa-cloud-showers-heavy"></i>',
      1069:'<i class="fas fa-cloud-rain"></i>',1087:'<i class="fas fa-bolt"></i>',1114:'<i class="fas fa-snowflake"></i>',
      1117:'<i class="fas fa-snowflake"></i>',1135:'<i class="fas fa-smog"></i>',1147:'<i class="fas fa-smog"></i>',
      1150:'<i class="fas fa-cloud-rain"></i>',1153:'<i class="fas fa-cloud-rain"></i>',1168:'<i class="fas fa-cloud-rain"></i>',
      1171:'<i class="fas fa-cloud-rain"></i>',1180:'<i class="fas fa-cloud-rain"></i>',1183:'<i class="fas fa-cloud-rain"></i>',
      1186:'<i class="fas fa-cloud-showers-heavy"></i>',1189:'<i class="fas fa-cloud-showers-heavy"></i>',1192:'<i class="fas fa-cloud-showers-heavy"></i>',
      1195:'<i class="fas fa-cloud-showers-heavy"></i>',1198:'<i class="fas fa-cloud-rain"></i>',1201:'<i class="fas fa-cloud-rain"></i>',
      1204:'<i class="fas fa-cloud-rain"></i>',1207:'<i class="fas fa-cloud-rain"></i>',1210:'<i class="fas fa-snowflake"></i>',
      1213:'<i class="fas fa-snowflake"></i>',1216:'<i class="fas fa-snowflake"></i>',1219:'<i class="fas fa-snowflake"></i>',
      1222:'<i class="fas fa-snowflake"></i>',1225:'<i class="fas fa-snowflake"></i>',1237:'<i class="fas fa-snowflake"></i>',
      1240:'<i class="fas fa-cloud-rain"></i>',1243:'<i class="fas fa-cloud-showers-heavy"></i>',1246:'<i class="fas fa-cloud-showers-heavy"></i>',
      1249:'<i class="fas fa-cloud-rain"></i>',1252:'<i class="fas fa-cloud-rain"></i>',1255:'<i class="fas fa-snowflake"></i>',
      1258:'<i class="fas fa-snowflake"></i>',1261:'<i class="fas fa-snowflake"></i>',1264:'<i class="fas fa-snowflake"></i>',
      1273:'<i class="fas fa-cloud-showers-heavy"></i>',1276:'<i class="fas fa-cloud-showers-heavy"></i>',1279:'<i class="fas fa-snowflake"></i>',
      1282:'<i class="fas fa-snowflake"></i>'
    };
    
    const getIcon = code => icons[code] || '<i class="fas fa-cloud"></i>';
  </script>
</body>
</html>
