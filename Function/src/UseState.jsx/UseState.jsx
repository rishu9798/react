import React ,{useState}from 'react'


function UseState() {
  let count = 10
    const [first, setfirst] = useState(count)

    function Change(){
        setfirst (prev=>prev+1)
    }
    function Decrease(){
      if(first <= 0){
         return;
      }
      else{
        setfirst(prev=>prev-1)
      }
    }
  return (
    <div>
        <h1>{first}</h1>
        <button onClick={Change}>count</button>
        <button onClick={Decrease}> decrese</button>
        
        </div>
  )
}

export default UseState