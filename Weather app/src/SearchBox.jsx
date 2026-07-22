import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";

export default function SearchBox({updateInfo}) {
  const [city, setCity] = useState("");


  const getWeather = async () => {
  try {
    // Step 1: Get city coordinates
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
    );

    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      alert("City not found");
      return null;
    }

    const place = geoData.results[0];

    // Step 2: Get weather
 // Step 2: Get weather
const weatherRes = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`
);

const weatherData = await weatherRes.json();

    const result = {
      city: place.name,
      state: place.admin1,
      country: place.country,

      lat: place.latitude,
      lon: place.longitude,

      temp: weatherData.current.temperature_2m,
      humidity: weatherData.current.relative_humidity_2m,
      windSpeed: weatherData.current.wind_speed_10m,
         feelsLike: weatherData.current.apparent_temperature,

      maxTemp: weatherData.daily.temperature_2m_max[0],
      minTemp: weatherData.daily.temperature_2m_min[0],
    };

    console.log(result);
    return result;

  } catch (err) {
    console.log(err);
    return null;
  }
};
  const handleChange = (evt) => {
    setCity(evt.target.value);
  };

 const handleSubmit = async (evt) => {
  evt.preventDefault();

  if (city.trim() === "") {
    alert("Please enter a city name");
    return;
  }

  const info = await getWeather();


if (info) {
  updateInfo(info);
}

setCity("");
};
  return (
    <div className="searchBox">
   

      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />

        <br />
        <br />

        <Button variant="contained" type="submit">
          Search
        </Button>
      </form>
    </div>
  );
}