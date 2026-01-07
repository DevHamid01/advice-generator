import React, { useState, useEffect } from 'react'
import './App.css'

const App = () => {
  const [advice, setAdvice] = useState("")
  useEffect(() => {
    fetch("https://api.adviceslip.com/advice")
      .then((response) => response.json())
      .then((data) => setAdvice(data.slip.advice))
      console.log(setAdvice)
  }, [])
  function handleClick(){
    setAdvice()
    
  }
  return (
    <div>
      <main>
        <h2>{`Advice #${advice ? advice.split(' ').length : 0}`}</h2>
        <p>{advice ? `"${advice}"` : 'Loading...'}</p>
        <img onClick={handleClick} src="./icon-dice.svg" alt="icon" />
      </main>
    </div>
  )
}

export default App