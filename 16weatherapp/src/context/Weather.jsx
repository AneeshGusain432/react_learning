import { createContext, useContext, useState } from "react";
import { getWeatherData, getWeatherLocation} from "../api";

export const WeatherContext = createContext(null)

export const useWeather = () => {
    return useContext(WeatherContext)
}

export const WeatherProvider = ({children}) => {
    const [data, setData] = useState(null)
    const [searchCity, setSearchCity] = useState(null)

    const fetchData = async () => {
        const response = await getWeatherData(searchCity)
        setData(response)
    }

    const fetchUserLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            const {latitude, longitude} = position.coords
            const data =  getWeatherLocation(latitude, longitude)
            setData(data)
        })
    }


    return(
        <WeatherContext.Provider value={{data, searchCity, setSearchCity, fetchData, fetchUserLocation}}>
            {children}
        </WeatherContext.Provider>
    )
}