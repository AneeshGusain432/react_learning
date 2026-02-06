import { useEffect, useState } from 'react'
import './App.css'
import getPost, { getrandomUser } from './apis'
import PostCard from './components/PostCard'
import UserCard from './components/UserCard'

function App() {
 
  const [data, setData] = useState(null)
  const [user, setUser] = useState("")

  useEffect(() => {
    getPost().then((data) => setData(data))
  }, [])

  useEffect(() => {
  getrandomUser().then((user) => setUser(user.results))
  }, [])

  const click = () => {
  getrandomUser().then((user) => setUser(user.results))
}

  // console.log(user)

  return (
    <>
    {user && <UserCard data={user} btn={click}/>}
    
    {
      data ? data.map((val) => <PostCard title={val.title} body={val.body}/>) : <p>no data found</p>
    }
    </>
  )
}

export default App
