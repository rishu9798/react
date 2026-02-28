import { useState } from 'react'

import './App.css'
import Navbar from './component/Navbar'

function App() {
  const [theme, setTheme] = useState("light")

  return (
    <>
      <h1>the color is  {theme}</h1>
      <Navbar theme={theme} setTheme={setTheme}/>
    </>
  )
}

export default App
