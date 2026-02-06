import React from 'react'

function Button({Click, value}) {
  return (
    <div className='btn'>
        <button onClick={Click}>{value}</button>
    </div>
  )
}

export default Button