import { useEffect } from 'react'
import './App.css'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'
import { useWeather} from './context/Weather'

function App() {

  const weather = useWeather()

  useEffect(() => {
    weather.fetchUserLocation()
  }, [])
  
  return (
   <>
     <Input/>
     <Button Click={weather.fetchData} value={"search"}/>
     <Card/>
     <Button value={"refresh"}/>
   </>
  )
}

export default App
