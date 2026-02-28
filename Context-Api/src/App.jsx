 import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import Button from './component/button'

function App() {
  const [theme, setTheme] = useState("Light")

  return (
    <>
      <Navbar theme={theme}/>
      <Button/>
    </>
  )
}

export default App
