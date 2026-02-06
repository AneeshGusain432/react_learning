import React, {useState, useContext} from 'react'
import UserContext from '../context/UserContext'


function Login() {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username, password})
    }

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
        <input style={{padding: 6}} value={username}
        onChange={(e) => setUsername(e.target.value)}
        type="text" placeholder='username' />
        
        <input style={{padding: 6}} value={password}
        onChange={(e) => setPassword(e.target.value)} 
        type="text" placeholder='password' />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login