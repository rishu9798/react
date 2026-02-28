import React ,{useState,useMemo}from 'react'


const arr = new Array(30_000_000).fill(0).map((_,i)=>{
    return {
        index:i,
        ismagical :i===29_000_00
    }
});

function Usememo () {
  const [count, setCount] = useState(0);
  const [num, setNum] = useState(arr);
  
  const magical = useMemo(()=>{
      return num.find(i=>i.ismagical===true);

  },[num])
   


  return (
    <>
          <h1>your magical number is {magical.index}</h1>
        <h1>{count}</h1>
        <button onClick={() => {
        setCount(prev => prev + 1);

      if (count === 10) {
          setNum(
           new Array(30_000_000).fill(0).map((_, i) => {
        return {
          index: i,
          ismagical: i === 9_000_000
        };
      })
    );
  }
}}>increase</button>

            
</>
  )
}

export default Usememo;
