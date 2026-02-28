import { useState,useEffect } from "react"

function UseEffect() {
    const [first, setfirst] = useState(0);
    const [second, setSecond] = useState(0);

    const incresed =()=>{
        setfirst(prev=>prev+1);
    }
    const decreased = ()=>{
        setSecond(prev=>prev-1);
    }
    useEffect(()=>{
        console.log("useEffect is called ");

    },[first])

  return (
    <div>
        <h1>increse by one: {first}</h1>
        <h1>decrese by one: {second}</h1>
        <br />
        <button onClick={incresed}  className="bg-amber-600 border-2 rounded">increse</button>
        <button onClick={decreased} className="bg-black border-2 rounded-2xl text-amber-50">decreased</button>
    </div>
  )
}

export default UseEffect