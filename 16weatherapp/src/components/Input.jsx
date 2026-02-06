import React from 'react'
import { useWeather } from '../context/Weather'

function Input() {

    const weather = useWeather()
    console.log(weather)
  return (
    <div className='input-field'>
        <input
        placeholder="search here"
        value={weather.searchCity} 
        onChange={(e) => weather.setSearchCity(e.target.value)} />
    </div>
  )
}

export default Input