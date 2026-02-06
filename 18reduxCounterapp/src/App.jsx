
import './App.css'
import { addNum } from './features/counter/counterSlice'
import {useDispatch, useSelector} from "react-redux"

function App() {
  const dispatch = useDispatch()
  const inrement = useSelector(state => state.count)

  const sum = () => {
    dispatch(addNum(1))
  }

  const dec = () => {
    dispatch(addNum(-1))
  }

  return (
    <div>
    <button onClick={sum}>increment</button>
    <h2>count {inrement}</h2>
    <button onClick={dec}> decrement</button>
    </div>
  )
}

export default App
