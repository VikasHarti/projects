/**
 * Thiranex SPA - Weather View Component
 */
export const WeatherView = {
  currentCity: '',
  currentCountry: '',
  weatherData: null,
  tempUnit: 'C',
  history: [],
  weatherCodeMap: {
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
  },
  svgs: {
    sunny: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Sunny sky icon"><circle cx="50" cy="50" r="18" fill="none" stroke="currentColor" stroke-width="5"/><path d="M50 8 V20 M50 80 V92 M8 50 H20 M80 50 H92 M20.3 20.3 L28.8 28.8 M71.2 71.2 L79.7 79.7 M20.3 79.7 L28.8 71.2 M71.2 20.3 L79.7 28.8" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    'partly-cloudy': `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Partly cloudy sky icon"><path d="M42 22 A 12 12 0 1 1 56 36 M38 8 A 6 6 0 0 1 40 12" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M30 65h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 65Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>`,
    cloudy: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Cloudy overcast icon"><path d="M25 65h44a16 16 0 0 0 5-31.2a15 15 0 0 0-27.1-7.7a12.5 12.5 0 0 0-21.9 13.8A13.5 13.5 0 0 0 25 65Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/></svg>`,
    fog: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Foggy atmosphere icon"><path d="M20 35h60 M15 47h70 M25 59h50 M35 71h30" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
    rainy: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Rainy icon with clouds and drops"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M32 68 l-4 8 M45 68 l-4 8 M58 68 l-4 8" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    showers: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Heavy rain showers icon"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M30 65 l-6 12 M42 65 l-6 12 M54 65 l-6 12 M66 65 l-6 12" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    sleet: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Freezing sleet or hail icon"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M32 66 l-4 8 M44 66 v4 M56 66 l-4 8 M38 74 v4" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>`,
    snowy: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Snowy weather icon with snowflake details"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><circle cx="34" cy="68" r="2.5" fill="currentColor"/><circle cx="48" cy="74" r="2.5" fill="currentColor"/><circle cx="60" cy="68" r="2.5" fill="currentColor"/></svg>`,
    thunderstorm: `<svg class="weather-svg" viewBox="0 0 100 100" width="80" height="80" aria-label="Stormy sky with lightning bolt"><path d="M30 55h35a13 13 0 0 0 4-25.3a12 12 0 0 0-21.7-6.2a10 10 0 0 0-17.3 11A10.5 10.5 0 0 0 30 55Z" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><path d="M43 60 l-7 12 h10 l-4 8 l11-13 h-10 Z" fill="currentColor" stroke="currentColor" stroke-width="1.5"/></svg>`
  },

  template: () => `
    <section class="section weather-section" aria-labelledby="weather-heading">
      <h1 id="weather-heading" class="hero-gradient-text" style="font-size: 2.75rem; margin-bottom: 0.5rem;">Weather Hub</h1>
      <p class="section-lead">Asynchronous metrics. Search coordinates, query live public API weather forecasts, and check conditions with zero external APIs setups required.</p>
      
      <!-- Screen Reader Live Region -->
      <div id="weather-live-announcer" class="sr-only" aria-live="polite" aria-atomic="true"></div>

      <div class="weather-dashboard">
        
        <!-- Sidebar Controls & Recent Searches -->
        <aside class="weather-sidebar">
          
          <!-- Search City Card -->
          <div class="weather-card">
            <h2 class="weather-card-title">
              <svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/>
              </svg>
              Search City
            </h2>
            <form id="weather-search-form" class="weather-form" novalidate>
              <div class="form-group">
                <label for="weather-city-input" class="form-label">City Name</label>
                <div class="weather-search-input-wrapper">
                  <input type="text" id="weather-city-input" class="form-input" placeholder="e.g. Paris, Tokyo, New York" required autocomplete="off">
                </div>
                <span id="weather-city-error" class="error-text" style="display: none; color: var(--error); font-size: 0.75rem; font-weight: 600; margin-top: 0.25rem;"></span>
              </div>
              
              <div class="weather-form-actions">
                <button type="submit" class="btn btn-primary" style="justify-content: center; width: 100%;">
                  Search
                  <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.637 10.637Z"/>
                  </svg>
                </button>
                <button type="button" id="weather-geo-btn" class="btn btn-secondary" style="justify-content: center; width: 100%; margin-top: var(--space-xs);">
                  Locate Me
                  <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>

          <!-- Recent Search History Card -->
          <div id="weather-history-card" class="weather-card" style="display: none;">
            <div class="weather-history-header">
              <h2 class="weather-card-title" style="margin-bottom: 0;">
                Recent Searches
              </h2>
              <button id="weather-clear-history-btn" class="btn-text-only" type="button" aria-label="Clear all search history">
                Clear
              </button>
            </div>
            <ul id="weather-history-list" class="weather-history-list" aria-label="Recent search history">
              <!-- Dynamically populated -->
            </ul>
          </div>

        </aside>

        <!-- Weather Display Panel -->
        <section class="weather-workspace" aria-label="Weather metrics and forecast display">
          
          <!-- Empty State -->
          <div id="weather-empty-state" class="weather-card weather-empty-state">
            <svg aria-hidden="true" width="64" height="64" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m0 13.5V21M4.22 4.22l1.59 1.59m12.38 12.38 1.59 1.59M3 12h2.25m13.5 0H21M4.22 19.78l1.59-1.59m12.38-12.38 1.59-1.59M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"/>
            </svg>
            <h3>Ready to Check Weather</h3>
            <p>Enter a city name on the search bar or click "Locate Me" to get real-time weather analytics.</p>
          </div>

          <!-- Loading Card -->
          <div id="weather-loading-card" class="weather-card weather-loading" style="display: none;" aria-live="assertive">
            <div class="loading-spinner" aria-hidden="true"></div>
            <p>Fetching real-time weather metrics...</p>
          </div>

          <!-- Error Card -->
          <div id="weather-error-card" class="weather-card error-card" style="display: none;" tabindex="-1">
            <div class="error-icon-wrapper" aria-hidden="true">
              <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"/>
              </svg>
            </div>
            <div class="error-content">
              <h3 id="error-title">Unable to Fetch Weather</h3>
              <p id="error-description">Please check your connection and try again.</p>
            </div>
          </div>

          <!-- Main Weather Display Dashboard (Hidden by default) -->
          <div id="weather-main-panel" style="display: none;">
            
            <!-- Current Weather Card -->
            <div id="weather-glow-container" class="weather-card current-weather-card">
              
              <div class="current-weather-header">
                <div>
                  <h3 id="weather-location" class="weather-location-title" tabindex="-1">Paris, FR</h3>
                  <p id="weather-date" class="weather-date-subtitle">Saturday, July 4, 2026</p>
                </div>
                
                <!-- Unit Switcher -->
                <div class="unit-toggle-wrapper">
                  <span id="unit-label" class="sr-only">Temperature unit</span>
                  <button id="unit-toggle" class="unit-toggle-btn" type="button" aria-labelledby="unit-label">
                    <span>&deg;C</span>
                    <span class="divider">/</span>
                    <span class="inactive">&deg;F</span>
                  </button>
                </div>
              </div>

              <div class="current-weather-body">
                <!-- Condition Icon (Dynamic SVG) -->
                <div id="weather-svg-container" class="weather-icon-wrapper" aria-hidden="true">
                  <!-- Injected SVG -->
                </div>
                
                <div class="weather-temp-details">
                  <div id="weather-temp" class="weather-temp-value">24&deg;C</div>
                  <div id="weather-condition" class="weather-condition-text">Mainly Clear</div>
                  <div id="weather-temp-range" class="weather-temp-range">High: 27&deg; | Low: 16&deg;</div>
                </div>
              </div>

              <!-- Main weather stats grid -->
              <div class="weather-stats-grid">
                <div class="stat-card">
                  <span class="stat-label">Feels Like</span>
                  <span id="weather-feels-like" class="stat-value">25&deg;C</span>
                </div>
                <div class="stat-card">
                  <span class="stat-label">Humidity</span>
                  <span id="weather-humidity" class="stat-value">62%</span>
                </div>
                <div class="stat-card">
                  <span class="stat-label">Wind Speed</span>
                  <span id="weather-wind" class="stat-value">12 km/h</span>
                </div>
                <div class="stat-card">
                  <span class="stat-label">Precipitation</span>
                  <span id="weather-precipitation" class="stat-value">0.0 mm</span>
                </div>
              </div>
            </div>

            <!-- 5-Day Forecast Grid -->
            <div class="weather-card" style="margin-top: var(--space-lg);">
              <h3 class="weather-card-title">5-Day Forecast</h3>
              <ul id="weather-forecast-list" class="weather-forecast-list" aria-label="5 day forecast list">
                <!-- Dynamically populated -->
              </ul>
            </div>

          </div>

        </section>

      </div>
    </section>
  `,

  init: async function(router) {
    this.loadHistory();
    this.setupEventListeners(router);
  },

  loadHistory: function() {
    try {
      const data = localStorage.getItem('weather_history');
      if (data) {
        this.history = JSON.parse(data);
      } else {
        this.history = [];
      }
    } catch (e) {
      console.warn('localStorage access failed:', e);
      this.history = [];
    }
    this.renderHistory();
  },

  saveHistory: function() {
    try {
      localStorage.setItem('weather_history', JSON.stringify(this.history));
    } catch (e) {
      console.warn('localStorage write failed:', e);
    }
    this.renderHistory();
  },

  setupEventListeners: function(router) {
    const searchForm = document.getElementById('weather-search-form');
    const cityInput = document.getElementById('weather-city-input');
    const geoBtn = document.getElementById('weather-geo-btn');
    const unitToggleBtn = document.getElementById('unit-toggle');
    const clearHistoryBtn = document.getElementById('weather-clear-history-btn');
    const historyList = document.getElementById('weather-history-list');

    if (searchForm) {
      searchForm.addEventListener('submit', (e) => this.handleSearch(e, router));
    }

    if (cityInput) {
      cityInput.addEventListener('input', () => {
        const cityError = document.getElementById('weather-city-error');
        if (cityError) {
          cityInput.classList.remove('invalid');
          cityError.style.display = 'none';
        }
      });
    }

    if (geoBtn) {
      geoBtn.addEventListener('click', () => this.handleGeolocation(router));
    }

    if (unitToggleBtn) {
      unitToggleBtn.addEventListener('click', () => this.handleUnitToggle());
    }

    if (clearHistoryBtn) {
      clearHistoryBtn.addEventListener('click', () => this.handleClearHistory());
    }

    if (historyList) {
      historyList.addEventListener('click', (e) => this.handleHistoryClick(e, router));
    }
  },

  handleSearch: async function(e, router) {
    e.preventDefault();
    const cityInput = document.getElementById('weather-city-input');
    const city = cityInput.value.trim();

    if (!city) {
      this.showInputError('Please enter a city name.');
      return;
    }

    this.clearInputError();
    await this.performWeatherLookup(city, router);
  },

  showInputError: function(message) {
    const cityInput = document.getElementById('weather-city-input');
    const cityError = document.getElementById('weather-city-error');
    if (cityInput && cityError) {
      cityInput.classList.add('invalid');
      cityError.textContent = message;
      cityError.style.display = 'block';
      cityInput.focus();
    }
  },

  clearInputError: function() {
    const cityInput = document.getElementById('weather-city-input');
    const cityError = document.getElementById('weather-city-error');
    if (cityInput && cityError) {
      cityInput.classList.remove('invalid');
      cityError.style.display = 'none';
    }
  },

  performWeatherLookup: async function(cityName, router) {
    this.showState('loading');
    this.announceToScreenReader(`Searching weather for ${cityName}...`, router);

    try {
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
      const geoRes = await fetch(geoUrl);

      if (!geoRes.ok) {
        throw new Error('Geocoding request failed.');
      }

      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        this.showError('City Not Found', `We couldn't find "${cityName}". Please check spelling.`);
        this.announceToScreenReader(`City not found for search: ${cityName}`, router);
        return;
      }

      const result = geoData.results[0];
      const lat = result.latitude;
      const lon = result.longitude;
      
      this.currentCity = result.name;
      this.currentCountry = result.country || result.country_code || '';

      await this.fetchWeatherData(lat, lon);
      this.addToHistory(this.currentCity, this.currentCountry);
      
      this.renderWeather();
      this.showState('main');
      
      const tempString = this.formatTemp(this.weatherData.current.temperature_2m);
      const condString = this.weatherCodeMap[this.weatherData.current.weather_code]?.desc || 'Unknown';
      this.announceToScreenReader(`Weather loaded for ${this.currentCity}. Conditions are ${condString}, temperature is ${tempString}.`, router);
      
      setTimeout(() => {
        document.getElementById('weather-location')?.focus();
      }, 200);

    } catch (error) {
      console.error(error);
      if (!navigator.onLine) {
        this.showError('Network Error', 'It looks like you are offline. Please check your internet connection.');
      } else {
        this.showError('Fetch Failure', 'Failed to retrieve weather metrics. Please try again.');
      }
      this.announceToScreenReader('Error retrieving weather data.', router);
    }
  },

  fetchWeatherData: async function(lat, lon) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
    const response = await fetch(weatherUrl);

    if (!response.ok) {
      throw new Error('Weather API request failed.');
    }

    this.weatherData = await response.json();
  },

  handleGeolocation: function(router) {
    if (!navigator.geolocation) {
      this.showError('Not Supported', 'Geolocation is not supported by your browser.');
      this.announceToScreenReader('Geolocation is not supported by your browser.', router);
      return;
    }

    this.showState('loading');
    this.announceToScreenReader('Requesting your device coordinates...', router);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          this.currentCity = 'Your Location';
          this.currentCountry = '';

          await this.fetchWeatherData(lat, lon);
          this.renderWeather();
          this.showState('main');
          
          const tempString = this.formatTemp(this.weatherData.current.temperature_2m);
          const condString = this.weatherCodeMap[this.weatherData.current.weather_code]?.desc || 'Unknown';
          this.announceToScreenReader(`Weather loaded for your location. Current conditions are ${condString} with a temperature of ${tempString}.`, router);
          
          setTimeout(() => {
            document.getElementById('weather-location')?.focus();
          }, 200);
        } catch (error) {
          console.error(error);
          this.showError('Fetch Failure', 'Failed to retrieve weather for your coordinates.');
          this.announceToScreenReader('Failed to retrieve weather for your location coordinates.', router);
        }
      },
      (error) => {
        let errorMsg = 'Access to geolocation was denied. Please search manually.';
        if (error.code === error.POSITION_UNAVAILABLE) {
          errorMsg = 'Location information is unavailable. Please search manually.';
        } else if (error.code === error.TIMEOUT) {
          errorMsg = 'Location request timed out. Please search manually.';
        }
        this.showError('Location Access Failed', errorMsg);
        this.announceToScreenReader(errorMsg, router);
      },
      { timeout: 8000 }
    );
  },

  handleUnitToggle: function() {
    this.tempUnit = this.tempUnit === 'C' ? 'F' : 'C';
    
    // Toggle active visual classes
    const btn = document.getElementById('unit-toggle');
    if (btn) {
      const c = btn.querySelector('span:first-child');
      const f = btn.querySelector('span:last-child');
      
      if (this.tempUnit === 'C') {
        c.classList.remove('inactive');
        f.classList.add('inactive');
      } else {
        c.classList.add('inactive');
        f.classList.remove('inactive');
      }
    }

    if (this.weatherData) {
      this.renderWeather();
    }
  },

  addToHistory: function(city, country) {
    const key = country ? `${city}, ${country}` : city;
    
    // Remove if already exists
    this.history = this.history.filter(item => {
      const itemKey = item.country ? `${item.city}, ${item.country}` : item.city;
      return itemKey.toLowerCase() !== key.toLowerCase();
    });

    // Add to front
    this.history.unshift({ city, country });

    // Limit to 5
    if (this.history.length > 5) {
      this.history.pop();
    }

    this.saveHistory();
  },

  handleClearHistory: function() {
    this.history = [];
    this.saveHistory();
    this.announceToScreenReader('Search history cleared.');
  },

  handleHistoryClick: async function(e, router) {
    const btn = e.target.closest('.weather-history-btn');
    if (!btn) return;

    const city = btn.dataset.city;
    const country = btn.dataset.country;

    document.getElementById('weather-city-input').value = country ? `${city}, ${country}` : city;
    this.clearInputError();
    await this.performWeatherLookup(city, router);
  },

  renderHistory: function() {
    const card = document.getElementById('weather-history-card');
    const list = document.getElementById('weather-history-list');
    if (!card || !list) return;

    if (this.history.length === 0) {
      card.style.display = 'none';
      return;
    }

    card.style.display = 'block';
    list.innerHTML = this.history.map(item => {
      const label = item.country ? `${item.city}, ${item.country}` : item.city;
      return `
        <li>
          <button class="weather-history-btn" data-city="${item.city}" data-country="${item.country}" type="button" aria-label="Search weather for ${label}">
            <svg aria-hidden="true" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
            </svg>
            <span>${label}</span>
          </button>
        </li>
      `;
    }).join('');
  },

  renderWeather: function() {
    if (!this.weatherData) return;

    const current = this.weatherData.current;
    const daily = this.weatherData.daily;

    const locationEl = document.getElementById('weather-location');
    const dateEl = document.getElementById('weather-date');
    const glowContainer = document.getElementById('weather-glow-container');
    const conditionEl = document.getElementById('weather-condition');
    const svgContainer = document.getElementById('weather-svg-container');
    const tempEl = document.getElementById('weather-temp');
    const tempRangeEl = document.getElementById('weather-temp-range');
    const feelsLikeEl = document.getElementById('weather-feels-like');
    const humidityEl = document.getElementById('weather-humidity');
    const windEl = document.getElementById('weather-wind');
    const precipitationEl = document.getElementById('weather-precipitation');
    const forecastList = document.getElementById('weather-forecast-list');

    // Location
    locationEl.textContent = this.currentCountry ? `${this.currentCity}, ${this.currentCountry}` : this.currentCity;
    
    // Parse UTC Date
    const weatherDate = new Date(current.time);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    dateEl.textContent = weatherDate.toLocaleDateString(undefined, options);

    // Weather code conditions map
    const wmoCode = current.weather_code;
    const mapping = this.weatherCodeMap[wmoCode] || { desc: 'Unknown Conditions', icon: 'partly-cloudy', class: 'weather-cloudy' };

    glowContainer.className = 'weather-card current-weather-card';
    glowContainer.classList.add(mapping.class);

    conditionEl.textContent = mapping.desc;
    svgContainer.innerHTML = this.svgs[mapping.icon] || this.svgs['partly-cloudy'];

    // Temperatures
    tempEl.innerHTML = `${this.formatTemp(current.temperature_2m)}`;
    const todayMax = daily.temperature_2m_max[0];
    const todayMin = daily.temperature_2m_min[0];
    tempRangeEl.textContent = `High: ${this.formatTemp(todayMax)} | Low: ${this.formatTemp(todayMin)}`;

    feelsLikeEl.textContent = this.formatTemp(current.apparent_temperature);
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windEl.textContent = `${current.wind_speed_10m} km/h`;
    precipitationEl.textContent = `${current.precipitation} mm`;

    // 5-Day Forecast
    forecastList.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
      const dateStr = daily.time[i];
      const dayDate = new Date(dateStr + 'T00:00');
      const dayLabel = dayDate.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
      
      const forecastCode = daily.weather_code[i];
      const forecastMap = this.weatherCodeMap[forecastCode] || { desc: 'Cloudy', icon: 'partly-cloudy' };
      const forecastSvg = this.svgs[forecastMap.icon] || this.svgs['partly-cloudy'];

      const maxTemp = daily.temperature_2m_max[i];
      const minTemp = daily.temperature_2m_min[i];

      const li = document.createElement('li');
      li.className = 'forecast-item';
      li.innerHTML = `
        <span class="forecast-day">${dayLabel}</span>
        <div class="forecast-condition" title="${forecastMap.desc}">
          <div class="forecast-icon" aria-hidden="true">
            ${forecastSvg}
          </div>
          <span class="forecast-desc">${forecastMap.desc}</span>
        </div>
        <span class="forecast-temp">
          <strong>${this.formatTemp(maxTemp)}</strong>
          <span style="opacity: 0.6; font-size: 0.85rem;">/ ${this.formatTemp(minTemp)}</span>
        </span>
      `;
      forecastList.appendChild(li);
    }
  },

  formatTemp: function(celsius) {
    if (this.tempUnit === 'C') {
      return `${Math.round(celsius)}&deg;C`;
    } else {
      const fahrenheit = (celsius * 9/5) + 32;
      return `${Math.round(fahrenheit)}&deg;F`;
    }
  },

  showState: function(state) {
    const emptyState = document.getElementById('weather-empty-state');
    const loadingCard = document.getElementById('weather-loading-card');
    const errorCard = document.getElementById('weather-error-card');
    const mainPanel = document.getElementById('weather-main-panel');

    if (emptyState) emptyState.style.display = state === 'empty' ? 'flex' : 'none';
    if (loadingCard) loadingCard.style.display = state === 'loading' ? 'flex' : 'none';
    if (errorCard) errorCard.style.display = state === 'error' ? 'flex' : 'none';
    if (mainPanel) mainPanel.style.display = state === 'main' ? 'block' : 'none';
  },

  showError: function(title, desc) {
    const errorCard = document.getElementById('weather-error-card');
    const errorTitle = document.getElementById('error-title');
    const errorDescription = document.getElementById('error-description');

    if (errorTitle) errorTitle.textContent = title;
    if (errorDescription) errorDescription.textContent = desc;

    this.showState('error');
    if (errorCard) {
      errorCard.focus();
    }
  },

  announceToScreenReader: function(message, router) {
    if (router && typeof router.announceToScreenReader === 'function') {
      router.announceToScreenReader(message);
    } else {
      const announcer = document.getElementById('weather-live-announcer');
      if (announcer) {
        announcer.textContent = '';
        setTimeout(() => {
          announcer.textContent = message;
        }, 100);
      }
    }
  },

  destroy: function() {
    // any cleanup
  }
};
