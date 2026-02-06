import React from 'react'

function UserCard( {data, btn}) {
  return (
    <div className='user-card'>
        <img className='user-img'/>
        <h3>{data[0].name.first}</h3>
        <p>{data[0].cell}</p>
        <p>{data[0].location.country}</p>
        <button onClick={btn}>click</button>
    </div>
  )
}

export default UserCard