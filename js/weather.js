/**
 * Thiranex Accessible Weather Dashboard (Phase 3)
 * Handles: Async Fetch API, API error handling, nested JSON parsing,
 * geocoding lookup, browser geolocation, search history state,
 * dynamic theme styling, and screen reader announcements.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. State ---
  let currentCity = '';
  let currentCountry = '';
  let weatherData = null; // Nested JSON weather object
  let tempUnit = 'C'; // 'C' or 'F'
  let history = [];

  // WMO Weather Code mappings to description, icon type, and styling class
  const weatherCodeMap = {
    0: { desc: 'Clear Sky', icon: 'sunny', class: 'weather-sunny' },
    1: { desc: 'Mainly Clear', icon: 'partly-cloudy', class: 'weather-cloudy' },
    2: { desc: 'Partly Cloudy', icon: 'partly-cloudy', class: 'weather-cloudy' },
    3: { desc: 'Overcast', icon: 'cloudy', class: 'weather-cloudy' },
    45: { desc: 'Foggy', icon: 'fog', class: 'weather-fog' },
    48: { desc: 'Depositing Rime Fog', icon: 'fog', class: 'weather-fog' },
    51: { desc: 'Light Drizzle', icon: 'rainy', class: 'weather-rainy' },
    53: { desc: 'Moderate Drizzle', icon: 'rainy', class: 'weather-rainy' },
    55: { desc: 'Dense Drizzle', icon: 'rainy', class: 'weather-rainy' },
    56: { desc: 'Light Freezing Drizzle', icon: 'sleet', class: 'weather-rainy' },
    57: { desc: 'Dense Freezing Drizzle', icon: 'sleet', class: 'weather-rainy' },
    61: { desc: 'Slight Rain', icon: 'rainy', class: 'weather-rainy' },
    63: { desc: 'Moderate Rain', icon: 'rainy', class: 'weather-rainy' },
    65: { desc: 'Heavy Rain', icon: 'rainy', class: 'weather-rainy' },
    66: { desc: 'Light Freezing Rain', icon: 'sleet', class: 'weather-rainy' },
    67: { desc: 'Heavy Freezing Rain', icon: 'sleet', class: 'weather-rainy' },
    71: { desc: 'Slight Snowfall', icon: 'snowy', class: 'weather-snowy' },
    73: { desc: 'Moderate Snowfall', icon: 'snowy', class: 'weather-snowy' },
    75: { desc: 'Heavy Snowfall', icon: 'snowy', class: 'weather-snowy' },
    77: { desc: 'Snow Grains', icon: 'snowy', class: 'weather-snowy' },
    80: { desc: 'Slight Rain Showers', icon: 'showers', class: 'weather-rainy' },
    81: { desc: 'Moderate Rain Showers', icon: 'showers', class: 'weather-rainy' },
    82: { desc: 'Violent Rain Showers', icon: 'showers', class: 'weather-rainy' },
    85: { desc: 'Slight Snow Showers', icon: 'snowy', class: 'weather-snowy' },
    86: { desc: 'Heavy Snow Showers', icon: 'snowy', class: 'weather-snowy' },
    95: { desc: 'Thunderstorm', icon: 'thunderstorm', class: 'weather-thunder' },
    96: { desc: 'Thunderstorm with Hail', icon: 'thunderstorm', class: 'weather-thunder' },
    99: { desc: 'Heavy Thunderstorm with Hail', icon: 'thunderstorm', class: 'weather-thunder' }
  };

  // --- 2. DOM Elements ---
  const searchForm = document.getElementById('weather-search-form');
  const cityInput = document.getElementById('weather-city-input');
  const cityError = document.getElementById('weather-city-error');
  const geoBtn = document.getElementById('weather-geo-btn');

  const historyCard = document.getElementById('weather-history-card');
  const historyList = document.getElementById('weather-history-list');
  const clearHistoryBtn = document.getElementById('weather-clear-history-btn');

  const emptyState = document.getElementById('weather-empty-state');
  const loadingCard = document.getElementById('weather-loading-card');
  const errorCard = document.getElementById('weather-error-card');
  const errorTitle = document.getElementById('error-title');
  const errorDescription = document.getElementById('error-description');

  const mainPanel = document.getElementById('weather-main-panel');
  const glowContainer = document.getElementById('weather-glow-container');
  const locationEl = document.getElementById('weather-location');
  const dateEl = document.getElementById('weather-date');
  const tempEl = document.getElementById('weather-temp');
  const conditionEl = document.getElementById('weather-condition');
  const tempRangeEl = document.getElementById('weather-temp-range');
  const svgContainer = document.getElementById('weather-svg-container');
  const unitToggleBtn = document.getElementById('unit-toggle');

  const feelsLikeEl = document.getElementById('weather-feels-like');
  const humidityEl = document.getElementById('weather-humidity');
  const windEl = document.getElementById('weather-wind');
  const precipitationEl = document.getElementById('weather-precipitation');

  const forecastList = document.getElementById('weather-forecast-list');
  const liveAnnouncer = document.getElementById('weather-live-announcer');

  // --- 3. SVGs for weather conditions ---
  const svgs = {
    sunny: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Sunny sky icon"><circle cx="50" cy="50" r="18" fill="none" stroke="currentColor" stroke-width="5"/><path d="M50 8 V20 M50 80 V92 M8 50 H20 M80 50 H92 M20.3 20.3 L28.8 28.8 M71.2 71.2 L79.7 79.7 M20.3 79.7 L28.8 71.2 M71.2 20.3 L79.7 28.8" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    'partly-cloudy': `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Partly cloudy sky icon"><path d="M42 22 A 12 12 0 1 1 56 36 M38 8 A 6 6 0 0 1 40 12" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M30 65h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 65Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>`,
    cloudy: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Cloudy overcast icon"><path d="M25 65h44a16 16 0 0 0 5-31.2a15 15 0 0 0-27.1-7.7a12.5 12.5 0 0 0-21.9 13.8A13.5 13.5 0 0 0 25 65Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>`,
    fog: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Foggy atmosphere icon"><path d="M20 35h60 M15 47h70 M25 59h50 M35 71h30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    rainy: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Rainy icon with clouds and drops"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M32 68 l-4 8 M45 68 l-4 8 M58 68 l-4 8" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    showers: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Heavy rain showers icon"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M30 65 l-6 12 M42 65 l-6 12 M54 65 l-6 12 M66 65 l-6 12" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    sleet: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Freezing sleet or hail icon"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M32 66 l-4 8 M44 66 v4 M56 66 l-4 8 M38 74 v4" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
    snowy: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Snowy weather icon with snowflake details"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><circle cx="34" cy="68" r="2.5" fill="currentColor"/><circle cx="48" cy="74" r="2.5" fill="currentColor"/><circle cx="60" cy="68" r="2.5" fill="currentColor"/></svg>`,
    thunderstorm: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Stormy sky with lightning bolt"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M43 60 l-7 12 h10 l-4 8 l11-13 h-10 Z" fill="currentColor" stroke="currentColor" stroke-width="1.5"/></svg>`
  };

  // Initialize App
  init();

  function init() {
    loadHistory();
    setupEventListeners();
  }

  // --- 4. Event Listeners ---
  function setupEventListeners() {
    searchForm.addEventListener('submit', handleSearch);
    geoBtn.addEventListener('click', handleGeolocation);
    unitToggleBtn.addEventListener('click', handleUnitToggle);
    clearHistoryBtn.addEventListener('click', handleClearHistory);
    historyList.addEventListener('click', handleHistoryClick);

    // Clear validation error dynamically on text typing
    cityInput.addEventListener('input', () => {
      if (cityInput.classList.contains('invalid')) {
        clearInputError();
      }
    });
  }

  // --- 5. Main Search Controller ---
  async function handleSearch(e) {
    e.preventDefault();
    const city = cityInput.value.trim();

    if (!city) {
      showInputError('Please enter a city name.');
      return;
    }

    clearInputError();
    await performWeatherLookup(city);
  }

  // Perform geocoding + weather fetch
  async function performWeatherLookup(cityName) {
    showState('loading');
    announceToScreenReader(`Searching weather for ${cityName}...`);

    try {
      // Step 1: Geocoding Lookup (City Name -> Coordinates)
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
      const geoRes = await fetch(geoUrl);

      if (!geoRes.ok) {
        throw new Error('Geocoding API request failed.');
      }

      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        showError('City Not Found', `We couldn't find "${cityName}". Please check the spelling and try again.`);
        announceToScreenReader(`City not found for search: ${cityName}`);
        return;
      }

      const result = geoData.results[0];
      const lat = result.latitude;
      const lon = result.longitude;
      
      currentCity = result.name;
      currentCountry = result.country || result.country_code || '';

      // Step 2: Fetch Weather (Coordinates -> Metrics)
      await fetchWeatherData(lat, lon);

      // Add to search history list
      addToHistory(currentCity, currentCountry);
      
      // Render
      renderWeather();
      showState('main');
      
      // Accessibility announcements
      const tempString = formatTemp(weatherData.current.temperature_2m);
      const condString = weatherCodeMap[weatherData.current.weather_code]?.desc || 'Unknown';
      announceToScreenReader(`Weather loaded for ${currentCity}. Current conditions are ${condString} with a temperature of ${tempString}.`);
      
      // Set focus to the weather panel header for keyboard screen reader flow
      setTimeout(() => locationEl.focus(), 200);

    } catch (error) {
      console.error('Weather Lookup Error:', error);
      if (!navigator.onLine) {
        showError('Network Error', 'It looks like you are offline. Please check your internet connection and try again.');
      } else {
        showError('Fetch Failure', 'Something went wrong while loading the weather data. Please try again later.');
      }
      announceToScreenReader('Error retrieving weather data.');
    }
  }

  // --- 6. Fetch Weather Data ---
  async function fetchWeatherData(lat, lon) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const response = await fetch(weatherUrl);

    if (!response.ok) {
      throw new Error('Weather API request failed.');
    }

    weatherData = await response.json();
  }

  // --- 7. Geolocation Controller ---
  function handleGeolocation() {
    if (!navigator.geolocation) {
      showError('Not Supported', 'Geolocation is not supported by your browser.');
      announceToScreenReader('Geolocation is not supported by your browser.');
      return;
    }

    showState('loading');
    announceToScreenReader('Requesting your device coordinates...');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          // Reverse-geocoding coordinates is a nice-to-have, but since Open-Meteo doesn't have a free reverse-geocoding API,
          // we can just use the coordinates directly, and name the city "Your Location"
          currentCity = 'Your Location';
          currentCountry = '';

          await fetchWeatherData(lat, lon);
          renderWeather();
          showState('main');
          
          const tempString = formatTemp(weatherData.current.temperature_2m);
          const condString = weatherCodeMap[weatherData.current.weather_code]?.desc || 'Unknown';
          announceToScreenReader(`Weather loaded for your location. Current conditions are ${condString} with a temperature of ${tempString}.`);
          
          setTimeout(() => locationEl.focus(), 200);
        } catch (error) {
          console.error('Geolocation Fetch Error:', error);
          showError('Fetch Failure', 'Failed to retrieve weather for your coordinates.');
          announceToScreenReader('Failed to retrieve weather for your location coordinates.');
        }
      },
      (error) => {
        console.warn('Geolocation Error Code:', error.code);
        let errorMsg = 'Access to geolocation was denied. Please search for your city manually.';
        if (error.code === error.POSITION_UNAVAILABLE) {
          errorMsg = 'Location information is currently unavailable. Please search manually.';
        } else if (error.code === error.TIMEOUT) {
          errorMsg = 'Location request timed out. Please try again or search manually.';
        }
        showError('Location Access Failed', errorMsg);
        announceToScreenReader(errorMsg);
      },
      { timeout: 8000 }
    );
  }

  // --- 8. Dynamic Dashboard Rendering ---
  function renderWeather() {
    if (!weatherData) return;

    const current = weatherData.current;
    const daily = weatherData.daily;

    // Location & Date
    locationEl.textContent = currentCountry ? `${currentCity}, ${currentCountry}` : currentCity;
    
    // Parse UTC Date to local dashboard format
    const weatherDate = new Date(current.time);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    dateEl.textContent = weatherDate.toLocaleDateString(undefined, options);

    // Weather condition details matching WMO code
    const wmoCode = current.weather_code;
    const mapping = weatherCodeMap[wmoCode] || { desc: 'Unknown Conditions', icon: 'partly-cloudy', class: 'weather-cloudy' };

    // Update dynamic background styling class based on weather condition
    // Clear old weather classes
    glowContainer.className = 'weather-card current-weather-card';
    glowContainer.classList.add(mapping.class);

    conditionEl.textContent = mapping.desc;
    
    // Set SVG Icon
    const svgMarkup = svgs[mapping.icon] || svgs['partly-cloudy'];
    svgContainer.innerHTML = svgMarkup;

    // Set Temperatures & Metrics
    tempEl.textContent = formatTemp(current.temperature_2m);
    
    const todayMax = daily.temperature_2m_max[0];
    const todayMin = daily.temperature_2m_min[0];
    tempRangeEl.textContent = `High: ${formatTemp(todayMax)} | Low: ${formatTemp(todayMin)}`;

    feelsLikeEl.textContent = formatTemp(current.apparent_temperature);
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windEl.textContent = `${current.wind_speed_10m} km/h`;
    precipitationEl.textContent = `${current.precipitation} mm`;

    // Render 5-Day Forecast (starting from tomorrow, day index 1 to 5)
    forecastList.innerHTML = '';
    
    for (let i = 1; i <= 5; i++) {
      const dateStr = daily.time[i];
      const maxTemp = daily.temperature_2m_max[i];
      const minTemp = daily.temperature_2m_min[i];
      const code = daily.weather_code[i];

      const forecastDate = new Date(dateStr);
      const dayLabel = forecastDate.toLocaleDateString(undefined, { weekday: 'short' });
      const fullDateLabel = forecastDate.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });

      const forecastMapping = weatherCodeMap[code] || { desc: 'Unknown', icon: 'partly-cloudy' };
      const forecastSvg = svgs[forecastMapping.icon] || svgs['partly-cloudy'];

      const row = document.createElement('div');
      row.className = 'forecast-row';
      row.setAttribute('tabindex', '0'); // Make focusable
      row.setAttribute('aria-label', `${fullDateLabel}: high of ${formatTemp(maxTemp)}, low of ${formatTemp(minTemp)}, condition: ${forecastMapping.desc}`);

      row.innerHTML = `
        <span class="forecast-day" aria-hidden="true">${dayLabel}</span>
        <div class="forecast-icon-wrapper" aria-hidden="true">${forecastSvg}</div>
        <span class="forecast-desc">${forecastMapping.desc}</span>
        <div class="forecast-temp-range" aria-hidden="true">
          <span class="temp-max">${formatTemp(maxTemp)}</span>
          <span class="temp-divider">/</span>
          <span class="temp-min">${formatTemp(minTemp)}</span>
        </div>
      `;
      forecastList.appendChild(row);
    }
  }

  // --- 9. Fahrenheit/Celsius Converter ---
  function handleUnitToggle() {
    tempUnit = tempUnit === 'C' ? 'F' : 'C';

    // Update ARIA pressed state and labels
    const isFahrenheit = tempUnit === 'F';
    unitToggleBtn.setAttribute('aria-pressed', isFahrenheit ? 'true' : 'false');
    unitToggleBtn.setAttribute('aria-label', isFahrenheit ? 'Change units to Celsius' : 'Change units to Fahrenheit');
    unitToggleBtn.textContent = isFahrenheit ? '°F' : '°C';

    if (weatherData) {
      renderWeather();
      announceToScreenReader(`Converted weather units to ${isFahrenheit ? 'Fahrenheit' : 'Celsius'}. Current temperature is ${tempEl.textContent}`);
    }
  }

  // Temperature formatter
  function formatTemp(celsiusVal) {
    if (tempUnit === 'F') {
      const fahrenheitVal = (celsiusVal * 9/5) + 32;
      return `${Math.round(fahrenheitVal)}°F`;
    }
    return `${Math.round(celsiusVal)}°C`;
  }

  // --- 10. UI State Controller ---
  function showState(state) {
    emptyState.style.display = state === 'empty' ? 'flex' : 'none';
    loadingCard.style.display = state === 'loading' ? 'flex' : 'none';
    errorCard.style.display = state === 'error' ? 'flex' : 'none';
    mainPanel.style.display = state === 'main' ? 'block' : 'none';
  }

  function showError(title, description) {
    showState('error');
    errorTitle.textContent = title;
    errorDescription.textContent = description;
    
    // Focus error card for screen readers
    setTimeout(() => {
      errorCard.focus();
    }, 100);
  }

  // Search input validation
  function showInputError(message) {
    cityInput.classList.add('invalid');
    cityInput.setAttribute('aria-invalid', 'true');
    cityError.textContent = message;
    cityError.style.display = 'block';
  }

  function clearInputError() {
    cityInput.classList.remove('invalid');
    cityInput.setAttribute('aria-invalid', 'false');
    cityError.textContent = '';
    cityError.style.display = 'none';
  }

  // --- 11. Local Storage Search History ---
  function loadHistory() {
    try {
      const saved = localStorage.getItem('weather_history');
      if (saved) {
        history = JSON.parse(saved);
        renderHistory();
      }
    } catch (e) {
      console.warn('localStorage read failed:', e);
    }
  }

  function saveHistory() {
    try {
      localStorage.setItem('weather_history', JSON.stringify(history));
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
  }

  function addToHistory(city, country) {
    // Search matching item
    const itemString = country ? `${city}, ${country}` : city;
    
    // Remove if already exists (so we can move it to the top)
    history = history.filter(item => item !== itemString);
    
    // Add to top
    history.unshift(itemString);
    
    // Limit to 5 items
    if (history.length > 5) {
      history.pop();
    }

    saveHistory();
    renderHistory();
  }

  function renderHistory() {
    if (history.length === 0) {
      historyCard.style.display = 'none';
      return;
    }

    historyCard.style.display = 'block';
    historyList.innerHTML = '';

    history.forEach(item => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.className = 'history-item-btn';
      btn.type = 'button';
      btn.setAttribute('aria-label', `Search weather for ${item}`);
      btn.textContent = item;
      
      li.appendChild(btn);
      historyList.appendChild(li);
    });
  }

  function handleHistoryClick(e) {
    const btn = e.target.closest('.history-item-btn');
    if (!btn) return;

    const cityStr = btn.textContent;
    cityInput.value = cityStr;
    clearInputError();
    performWeatherLookup(cityStr);
  }

  function handleClearHistory() {
    history = [];
    saveHistory();
    renderHistory();
    announceToScreenReader('Search history cleared.');
    cityInput.focus();
  }

  // --- 12. Screen Reader Live Region Announcer ---
  function announceToScreenReader(message) {
    liveAnnouncer.textContent = '';
    setTimeout(() => {
      liveAnnouncer.textContent = message;
    }, 100);
  }
});
