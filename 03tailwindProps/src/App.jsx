import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
function App() {

  const myobj = {
    name: "aneesh",
    age: 20
  }

  const newArr = [1,2,3,4]

  return (
    <>
     <h3 className='text-5xl text-green-400 font-bold p-2'>hello tailwind</h3>
        <Card username ="aneesh"/>
        <Card username="gusain" btn="visit"/>
    </>
  )
}

export default App
