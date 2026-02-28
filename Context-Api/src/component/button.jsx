import React, { useContext } from 'react'
import  { ThemeDataContext } from '../ThemeContext'

function Button() {
   const [country, setCountry] = useContext(ThemeDataContext);
//    console.log(context);
   

//    const chageCountry = ()=>{
//        setCountry(prev=>prev=="pakistan"?"Hindustan":"Pakistan")

       
    
//    }
  return (
    <div>
       <button className='button' onClick={()=>
        setCountry(prev=> prev=="pakistan"?"hindustan":"pakistan")
       }>chnage Country</button>
    </div>
  )
}

export default Button