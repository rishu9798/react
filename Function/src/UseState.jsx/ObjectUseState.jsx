import React,{useState} from 'react';
function ObjectUseState() {

    const user= {
        name:"raja",
        age:20
    }

    const  [first, setfirst] = useState(user);

    const changeAge=()=>{
        setfirst(prev=>({
            ...prev,
            age:30
        }));
    }
    const chnageUserName=()=>{
        setfirst(prev=>({
            ...prev,
            name:"alice"
        }));
    }
  return (   
  <div>
        <h1>hi my name is {first.name} and my age is {first.age}</h1>
      <button onClick={chnageUserName}>chage User name</button>
      <button onClick={changeAge}>change age </button>
  </div>
  )
}

export default ObjectUseState