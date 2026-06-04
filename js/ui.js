class UI {
    constructor () {
        this.location = document.getElementById("cityName");
        this.condition = document.getElementById("weatherCondition");
        this.icon = document.getElementById("weatherIcon");
        this.heat = document.getElementById("heat");
        this.minHeat = document.getElementById("minHeat");
        this.maxHeat = document.getElementById("maxHeat");
        this.pressure = document.getElementById("pressure");
        this.humidity = document.getElementById("humidity");
        this.windSpeed = document.getElementById("windSpeed");
        this.lon = document.getElementById("w-lon");
        this.lat = document.getElementById("w-lat");
    }
    
    

    paint (weather , location){
        this.location.textContent = location;
        this.condition.textContent = weather.weather[0].description;
        this.icon.src = `http://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}@2x.png`;
        this.heat.textContent = weather.main.temp;
        this.minHeat.textContent = weather.main.temp_min;
        this.maxHeat.textContent = weather.main.temp_max;
        this.pressure.textContent = weather.main.pressure;
        this.humidity.textContent = weather.main.humidity;
        this.windSpeed.textContent = weather.wind.speed;
        this.lon.textContent = weather.coord.lon;
        this.lat.textContent = weather.coord.lat;
        
    }

    loading (status){
        const changeCityBtn = document.getElementById("changeCityBtn");
        status == true ? changeCityBtn.disabled = true : changeCityBtn.disabled = false;
    }
    
}