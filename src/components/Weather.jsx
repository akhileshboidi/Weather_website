import React, { useState } from 'react'
import { useEffect } from 'react'
import search_icon from '../assets/search.png'
import clear_icon from '../assets/clear.png'
import cloud_icon from '../assets/cloud.png'
import drizzle_icon from '../assets/drizzle.png'
import rain_icon from '../assets/rain.png'
import snow_icon from '../assets/snow.png'
import wind_icon from '../assets/wind.png'
import humidity_icon from '../assets/humidity.png'
import './Weather.css'
import { useRef } from 'react'
function Weather() {
    const [weatherdata, setweatherdata] = useState(false)
    const inputref = useRef()
const allIcons = {
    "01d": clear_icon,   // clear sky day
    "01n": clear_icon,   // clear sky night

    "02d": cloud_icon,   // few clouds day
    "02n": cloud_icon,

    "03d": cloud_icon,   // scattered clouds
    "03n": cloud_icon,

    "04d": cloud_icon,   // broken clouds
    "04n": cloud_icon,

    "09d": drizzle_icon, // shower rain
    "09n": drizzle_icon,

    "10d": rain_icon,    // rain day
    "10n": rain_icon,

    // "11d": storm_icon,   // thunderstorm
    // "11n": storm_icon,

    "13d": snow_icon,    // snow
    "13n": snow_icon,

    // "50d": mist_icon,    // mist / fog
    // "50n": mist_icon
};

    const search = async (city) => {
        if (!city) {
            alert("Enter city name");
            return;
        }


        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

            const response = await fetch(url);

            if (!response.ok) {
                alert("City not found ");
                throw new Error("City not found or API error");
            }

            const data = await response.json();
            console.log(data);
            const icon = allIcons[data.weather[0].icon] || clear_icon;
            setweatherdata({
                humidity: data.main.humidity,
                windspeed: data.wind.speed,
                temperature: data.main.temp,
                location: data.name,
                icon: icon
            })

        } catch (error) {
            setweatherdata(false)
            console.error(error);
        }
    };

    useEffect(() => {

        fetch("https://ipapi.co/json/")
            .then(res => res.json())
            .then(data => {
                console.log(data.city);
                search(data.city);
            });

    }, []);
    
    return (

        <div className='weather'>
            <div className="searchbar">
                <input ref={inputref} onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        search(inputref.current.value);
                    }
                }} type="text" placeholder='search' />
                <img src={search_icon} alt="" onClick={() => search(inputref.current.value)} />
            </div>

            {weatherdata ? <>
                <img src={weatherdata.icon} alt="" className='weather-icon' />
                <p className='temperature'>{weatherdata.temperature}</p>
                <p className='location'>{weatherdata.location}</p>
                <div className="weather-data">

                    <div className="col">
                        <img src={humidity_icon} alt="" />
                        <div>
                            <p>{weatherdata.humidity}%</p>

                            <span>Humidity</span>
                        </div>
                    </div>

                    <div className="col">
                        <img src={wind_icon} alt="" />
                        <div>
                            <p>{weatherdata.windspeed}</p>
                            <span>Wind Speed</span>
                        </div>
                    </div>

                </div>

            </> : <> </>}


        </div>
    )
}

export default Weather