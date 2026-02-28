import { useState } from 'react';
import axios from 'axios'

function Axiosfetch() {
    const [Data, setdata] = useState([])
const url = 'https://jsonplaceholder.typicode.com/posts';

  const APi = ()=>{
  fetch(url)
    .then(response=>response.json())
    .then(data=>console.log(data))
    .catch((err)=>{
        console.log(err)
    })
  }
  const AXIOS = async()=>{
    const res = await axios.get(url);
    // const dataValue = ();
    const data = res.data;
    

    // const data = await res.data();
    console.log(data)
    // console.log(res);
    setdata(data)
    
  }

  return (
    <div>
        <button onClick={AXIOS} style={{cursor:"pointer"}}>click me </button>
        {Data.map((ele,idx)=>{
            return <div key={idx}>
                <p>{ele.body}</p>
                <h1>{ele.id}</h1>
                <p>{ele.title}</p>
                <h1>{ele.userId}</h1>
            </div>
        })}
    </div>
  )
}

export default Axiosfetch;