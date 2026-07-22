import { useState } from 'react';
import SearchBox  from './SearchBox'
import InfoBox from './infoBox';
export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city: "Pune",
  humidity: 91,
  lat: 18.51957,
  lon: 73.85535,
  maxTemp: 25.2,
  minTemp: 22,
  temp: 22,
    })

    let updateInfo=(result)=>{
      setWeatherInfo(result);
    }
    return (
    <div>
        <h1>Weather App</h1>
         <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo} />
    </div>
    );
}