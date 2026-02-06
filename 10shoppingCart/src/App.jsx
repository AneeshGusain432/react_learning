import './App.css'
import Cart from './components/Cart'
import Items from './components/items'

function App() {
 
  return (
    <>
    <Items name="macbook" price={10000}/>
    <Items name="mobile" price={2000}/>
    <Items name="drone" price={50000}/>
    <Cart/>
    </>
  )
}

export default App
