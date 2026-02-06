import React, { useEffect, useState } from 'react'

function Timer() {

    const [time, setTime] = useState(0)

    useEffect(() => {
        const Timer = setInterval(() => setTime(time + 1), 1000)
        console.log("time is mounting", Timer)

        return function() {
            clearInterval(Timer)
            console.log("time is unmouting", Timer)
        }

    }, [time])

  return (
    <div>
        <h1>Timer</h1>
        <h4>time is: {time}</h4>
        
    </div>
  )
}

export default Timer