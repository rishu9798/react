import React from 'react'

function LocalStorage() {
    const user = {
        userName:"johan cryuff",
        age:98,
        pro:"football"
    }

    localStorage.setItem('user',JSON.stringify(user));
    const user1= JSON.parse(localStorage.getItem('user'))
    console.log(user1);
    
  return (
    <div>
        <h1>Local storage</h1>
    </div>
  )
}

export default LocalStorage;