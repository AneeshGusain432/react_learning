import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

function Myapp(){
    return (
        <>
        <h1>custom func</h1>
        </>
    )
}

const name = "aneesh"

const reactElement = React.createElement(
    'a',
    {href: 'https://google.com', target: "_blank"},
    "click me to visit google",
    name
)

createRoot(document.getElementById('root')).render(

    <App />

)
