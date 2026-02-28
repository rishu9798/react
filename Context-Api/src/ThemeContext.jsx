import React, { createContext,useState } from 'react'


export const ThemeDataContext = createContext();


function ThemeContext({children}) {

    const [country, setCountry] = useState('Pakistan')
  return (
    <div>
        <ThemeDataContext.Provider value={[country,setCountry]}>
            {children}
        </ThemeDataContext.Provider>
        
    </div>
  )
}

export default ThemeContext