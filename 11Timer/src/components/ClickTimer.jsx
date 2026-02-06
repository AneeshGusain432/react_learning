import React, { useEffect, useState } from 'react'

function ClickTimer() {

    const [time, setTime] = useState(0)
    const [running, setRunning] = useState(false)


    useEffect(() => {
        let timer;
        if (running) {
           timer =  setInterval(() => setTime((time) => time + 1), 1000)
        }

            return function(){
                clearInterval(timer)
            }
    }, [running])

    const Start = () => {
        setRunning(true)
    }

    const Stop = () => {
        setRunning(false)
    }

  return (
    <div>
        <h1>Timer</h1>
        <h4>time is: {time}</h4>
        <button onClick={Start}>Start</button>
        <button onClick={Stop}>stop</button>
    </div>
  )
}

export default ClickTimer