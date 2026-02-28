
import './App.css'
 import { Route,Routes } from 'react-router-dom'
import Navbar from './component/Navbar'
import Fotter from './component/Fotter'
import About from './pages/About'
import Contact from './pages/contact'
import Home from './pages/Home'
import Notfound from './pages/notfound'
import Layout from './pages/LayOut'
import Product from './pages/Product'
import Men from './pages/men'
import Women from './pages/Women'
import Course from './pages/dynamic/Course'
import CouseDetail from './pages/dynamic/CouseDetail'
import About2 from './pages/dynamic/About2'




function App() {
  

  return (
    <>
      <div>
        
        <Routes>
           {/* <Route path='/' element={<Navbar/>}/> */}
           <Route element={<Layout/>}>
          <Route path='/about' element={<About/>}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/' element={<Home/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='/product/men' element={<Men/>}/>
          <Route path='/product/women' element={<Women/>}/>
          <Route path='/course' element={<Course/>}/>
          <Route path='/course/:id' element={<CouseDetail/>}/>
          <Route path='/course/about' element={<About2/>}/>
           
          </Route>
          <Route path='*' element={<Notfound/>}/>
        </Routes>
        
        
        
      </div>
  
    </>
  )
}

export default App
