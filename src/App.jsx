import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState("")

  const [changing, setChanging] = useState("")

  function testing(event) {
    const change = event.target.value
    setText(change)
  }
  return (
    <>
      <div className='one'>
        <h1>Text Chase Converter</h1>
      </div>
      <input type="text" onChange={testing} />
      <div className='button'>
        <button onClick={() => { setChanging("uppercase") }}>Convert to Uppercase</button>
        <button onClick={() => { setChanging("lowercase") }}>Convert to Lowercase</button>
      </div>
      <div className='two'>
        <p style={{ textTransform: changing }}>{text}</p>
      </div>

    </>
  )
}

export default App
