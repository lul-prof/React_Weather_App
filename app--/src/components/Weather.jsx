import React, { useRef, useEffect,useState } from 'react'
import './Weather.css'
import SearchIcon from '../assets/search.png'
import ClearIcon from '../assets/clear.png'
import CloudIcon from '../assets/cloud.png'
import RainIcon from '../assets/rain.png'
import SnowIcon from '../assets/snow.png'
import windIcon from '../assets/wind.png'
import HumidityIcon from '../assets/humidity.png'



const Weather = () => {
    const inputRef=useRef()
    const [weatherData, setWeatherData]=useState(false);
    const allIcons={
        "01d":ClearIcon,
        "01n":ClearIcon,
        "02d":CloudIcon,
        "02n":CloudIcon,
        "03d":CloudIcon,
        "03n":CloudIcon,
        "04d":CloudIcon,
        "04n":CloudIcon,
        "09d":RainIcon,
        "09n":RainIcon,
        "10d":RainIcon,
        "10n":RainIcon,
        "11d":RainIcon,
        "11n":RainIcon,
        "13d":SnowIcon,
        "13n":SnowIcon,
        
    }
    const search=async(city)=>{
        if(city===""){
            alert("Please enter a city name");
            return;
        }
        try{
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

            const response=await fetch(url);
            const data=await response.json();
            console.log("data", data);
            const icon=allIcons[data.weather[0].icon] || ClearIcon;
            setWeatherData({
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                temperature: Math.floor(data.main.temp),
                city: data.name,
                icon: icon

            });
        }catch(error){
            
            setWeatherData(false);
            console.log("error", error)
            alert("Failed to fetch weather data. Please try again.");
        }

    }

    useEffect(() =>{
        search("New York");
    },[]);

  return (
    <div className='weather'>
        <div className='search-bar'>
            <input ref={inputRef} type="text" placeholder='Enter city name...' />
            <img src={SearchIcon} alt="Search" onClick={()=>search(inputRef.current.value)} />
        </div>

        {weatherData?<>
         <img src={weatherData.icon} alt="" className='weather-icon' />
        <p className='temperature'>{weatherData.temperature}°C</p>
        <p className='location'>{weatherData.location}</p>
        <div className='weather-data'>
            <div className='col'>
                <img src={HumidityIcon} alt="humidity" />
                <div>
                    <p>{weatherData.humidity}%</p>
                    <span>Humidity</span>
                </div>
            </div>
            <div className='col'>
                <img src={windIcon} alt="wind" />
                <div>
                    <p>{weatherData.windSpeed}km/h</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>
        </>:<></>}

       
    

    </div>
  )
}

export default Weather