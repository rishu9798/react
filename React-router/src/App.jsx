 import { Route,Routes } from 'react-router-dom'

import About from './component/About'
import Contact from './component/Contact'
import Home from './component/Home'
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
  
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      
    </Routes>

     
    </>
  )
}

export default App
