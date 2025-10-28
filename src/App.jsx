import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

const [counter, setCounter] = useState(15)


  function addvalue(){
  
    setCounter(counter+1)
    console.log("value after adding",counter)
  }
function removevalue(){

  setCounter(counter-1)
  console.log("value after removing",counter)
} 


  return (
  <>
  <h1>chai aur react</h1>
  <h2>counter value: {counter} </h2>
  <button onClick={addvalue}>add value</button>
  <br/>
  <button onClick={removevalue}>value</button>
  <p>footer </p>
  </>
  )
}

export default App
