// ---------- Dashboard KPIs ----------
async function updateDashboard(){
    const plants = await loadPlants();

    const totalReferences = plants.filter(function(plant){
        return plant.quantity > 0;
    }).length;

    const totalUnits = plants.reduce(function(total, plant){
        return total + plant.quantity;
    }, 0);

    const inventoryValue = plants.reduce(function(total, plant){
        return total + (plant.quantity * plant.price);
    }, 0);

    document.getElementById("totalReferences").textContent = totalReferences;
    document.getElementById("totalUnits").textContent = totalUnits;
    document.getElementById("inventoryValue").textContent = inventoryValue.toFixed(2) + " DH";
}

updateDashboard();


// ---------- Weather (Open-Meteo) ----------
const weatherButton = document.getElementById("weatherButton");
const cityInput = document.getElementById("cityInput");
const weatherLoading = document.getElementById("weatherLoading");
const weatherError = document.getElementById("weatherError");

function getWateringAdvice(temperature, precipitation, windSpeed){
    if (precipitation > 1){
        return "Il pleut : inutile d'arroser aujourd'hui.";
    }
    if (temperature >= 30){
        return "Forte chaleur : arrosez tôt le matin ou en fin de journée, abondamment.";
    }
    if (windSpeed >= 30){
        return "Vent fort : le sol sèche vite, vérifiez l'humidité avant d'arroser.";
    }
    if (temperature <= 10){
        return "Temps frais : arrosez peu, les plantes consomment moins d'eau.";
    }
    return "Conditions normales : un arrosage modéré suffit.";
}

async function getWeather(city){
    weatherError.classList.add("hidden");
    weatherLoading.classList.remove("hidden");

    // Step 1: city name -> latitude / longitude
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr`;

    try {
        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (!geoData.results){
            weatherError.classList.remove("hidden");
            return;
        }

        const latitude = geoData.results[0].latitude;
        const longitude = geoData.results[0].longitude;

        // Step 2: latitude / longitude -> current weather
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`;

        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        const temperature = weatherData.current.temperature_2m;
        const precipitation = weatherData.current.precipitation;
        const windSpeed = weatherData.current.wind_speed_10m;

        // Step 3: show results
        document.getElementById("temperature").textContent = temperature + " °C";
        document.getElementById("precipitation").textContent = precipitation + " mm";
        document.getElementById("windSpeed").textContent = windSpeed + " km/h";
        document.getElementById("wateringAdvice").textContent = getWateringAdvice(temperature, precipitation, windSpeed);

    } catch (error) {
        console.log("Erreur:", error);
        weatherError.classList.remove("hidden");
    } finally {
        weatherLoading.classList.add("hidden");
    }
}

weatherButton.addEventListener("click", function(){
    const city = cityInput.value.trim();
    if (city === ""){
        return;
    }
    getWeather(city);
});

cityInput.addEventListener("keydown", function(event){
    if (event.key === "Enter"){
        weatherButton.click();
    }
});

// Show results as soon as the page opens
cityInput.value = "Marrakech";
getWeather("Marrakech");
