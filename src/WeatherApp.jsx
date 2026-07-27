import SearchBox from "./SearchBox"
import InfoBox from "./InfoBox"
import { useState } from "react";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Sikar",
        feelsLike: 24.84,
        temp: 25.05,
        tempMin: 25.05,
        tempMax: 25.05,
        humidity: 47,
        weather: "Haze",
    });
    const updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    };
    return (
        <div style={{ textAlign: "center" }}>
            <h3>Basic Weather App</h3>
            <SearchBox updateInfo={updateInfo}  />
            <InfoBox info={weatherInfo} />
        </div>
    )
}