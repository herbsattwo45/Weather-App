// ******************************************************
// ** YOUR API KEY IS SAFELY INSERTED HERE **
// ******************************************************
const API_KEY = 'a25c78d5efcd624bd49cc0e79b9ae54f';
// ******************************************************


// Base URL for the OpenWeatherMap API's current weather data
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Get the HTML elements we need to interact with
const cityInput = document.getElementById('city-input');
const searchButton = document.getElementById('search-button');
const cityNameDisplay = document.getElementById('city-name');
const temperatureDisplay = document.getElementById('temperature');
const conditionDisplay = document.getElementById('condition');

// Function to fetch and display the weather data
async function fetchWeather(city) {
    // Construct the full URL: includes city, metric units (Celsius), and your API key
    const url = `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`;

    try {
        // 1. Use fetch() to get the data
        const response = await fetch(url);

        // 2. Check for an HTTP error (like 404 Not Found)
        if (!response.ok) {
            throw new Error(`City not found or API error: ${response.status}`);
        }

        // 3. Parse the JSON data into a JavaScript object
        const data = await response.json();

        // 4. Update the page display
        updateWeatherDisplay(data);

    } catch (error) {
        // Handle any errors (network issues, city not found, etc.)
        console.error("Error fetching weather data:", error);
        
        cityNameDisplay.textContent = 'City Not Found! 😞';
        temperatureDisplay.textContent = '';
        conditionDisplay.textContent = 'Please check the spelling.';
    }
}

// Function to update the HTML with the weather data
function updateWeatherDisplay(data) {
    // Extract the main pieces of data we need
    const city = data.name;
    const temp = Math.round(data.main.temp); 
    const condition = data.weather[0].main; 

    // Update the text content of the HTML elements
    cityNameDisplay.textContent = city;
    temperatureDisplay.textContent = `${temp}°C`;
    conditionDisplay.textContent = condition;
}

// Event Listener 1: When the search button is clicked
searchButton.addEventListener('click', () => {
    const city = cityInput.value.trim();
    
    if (city) {
        fetchWeather(city);
    } else {
        cityNameDisplay.textContent = 'Please enter a city.';
        temperatureDisplay.textContent = '';
        conditionDisplay.textContent = '';
    }
});

// Event Listener 2: Allows searching by pressing the 'Enter' key
cityInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        searchButton.click();
    }
});

// Load a default city when the page first opens
fetchWeather('Tokyo');