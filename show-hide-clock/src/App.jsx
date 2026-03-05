import { useState } from 'react'
import Clock from './Components/Clock'
import './App.css'

function App() {
  const [showClock,setShowClock] = useState(false)
  return (
    <div className='clock-container'>
      <button onClick={() => setShowClock(!showClock)}>
        {showClock?"Hide Clock":"Show Clock"}
      </button>

      {showClock && <Clock/>}
    </div>
  )
}

export default App
