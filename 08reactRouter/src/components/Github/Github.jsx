import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data = useLoaderData()

    // const [data, setData] = useState([])

    // useEffect(() => {
    //     fetch("https://api.github.com/users/AneeshGusain432")
    //     .then((res) => res.json())
    //     .then((data) => setData(data))
    // }, [])

  return (
    <div className=' text-center m-4 text-2xl'>Github followers: {data.followers}
    <img className='w-50' src={data.avatar_url} alt="git profile" /></div>
    
  )
}

export default Github

export const githubinfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/AneeshGusain432')
    return response.json()
}