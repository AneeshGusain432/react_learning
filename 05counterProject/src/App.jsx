import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(0)

  // let counter = 0

  const addValue = () => {
    
    if (counter >= 20) {
      console.log("can not set value greater than 20")

    } else {
    counter = counter + 1
    setCounter(counter)
    console.log('clicked', counter)
    }
    
  }
  
  
  const removeValue = () => {
    
    if (counter <= 0 ) {
      console.log("can not set negetive value")
    }
    else{
      counter = counter -1
      setCounter(counter)
      console.log('clicked', counter)
    }
 
  }

  return (
    <>
    <h1>aneesh aur React</h1>
    <h2>counter value: {counter}</h2>

    <button onClick={addValue}>add value {counter}</button> 
    <br />
    <button onClick={removeValue}>remove value</button>
    </>
  )
}

export default App
