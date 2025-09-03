document.addEventListener('DOMContentLoaded',()=>{
    const cityInput = document.getElementById('city-input');
    const getWeatherBtn = document.getElementById('get-weather-btn');
    const weatherInfo = document.getElementById('weather-info');
    const cityName = document.getElementById('city-name');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const errorMessage = document.getElementById('error-message');

    const API_KEY="1dbba9de069d9cf88c50e56152c8c24e"

    cityInput.addEventListener('keypress',(e)=>{
        if(e.key==="Enter"){
            getWeatherBtn.click();
        }
    })

    getWeatherBtn.addEventListener('click',async ()=>{
        const city = cityInput.value.trim();
        if(!city) return;

        try {
            const weatherData=await fetchWeatherData(city);
            displayWeatherData(weatherData);
            
        } catch (error) {
            showError()
        }
    })

    async function fetchWeatherData(city){
        const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const response=await fetch(url)
        if(!response.ok)throw new Error('City not found');
        const data=await response.json();
        return data;

    }

    function displayWeatherData(data){
        const {name,main,weather}=data
        cityName.textContent=name;
        temperature.textContent=`${main.temp} °C`;
        description.textContent=weather[0].description;


        weatherInfo.classList.remove('hidden');
        weatherInfo.style.animation='none'
        void weatherInfo.offsetWidth
        weatherInfo.style.animation=null
        errorMessage.classList.add('hidden');
    }

    function showError(){
        weatherInfo.classList.add('hidden');
        errorMessage.classList.remove('hidden');
    }
})