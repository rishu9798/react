import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../ThemeContext'

function Navbar(props) {
  const [country,setCountry] = useContext(ThemeDataContext);

  

  return (
    <div className='navbar'>
        <h1>{country}</h1>
        <Nav2 theme = {props.theme}/>
    </div>
  )
}

export default Navbar