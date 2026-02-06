import axios from 'axios'
import './App.css'
import { useEffect } from 'react'

const api = "https://jsonplaceholder.typicode.com/posts"

const posts = async () => {
   await axios.get(api)
}

useEffect(() => {
  posts()
}, [])


function App() {
 
  return (
    <>
    {}
    </>
  )
}

export default App
