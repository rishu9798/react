import React, { useState,useEffect } from 'react'
import axios from 'axios';
import Card from './component/Card';

function Galleryui() {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);
  const url = `https://picsum.photos/v2/list?page=${index}&limit=30`

  //  const getData = async ()=>{
  //       const res  = await axios.get(url);

  //       setUserData(res.data);
  //        console.log(res.data)
  //  }

   useEffect(()=>{
      // getData()

      const getData = async ()=>{
        try{
        const res  = await axios.get(url);

        setUserData(res.data);
         console.log(res.data)
      }
    
      catch(err){
        console.log(err)
      }
      
    }
    getData()
   },[index])

   let printUserdata = "no user data available ";
    if(userData.length > 0)
      { printUserdata = userData.map((ele)=>{
         return <div key={ele.id} className='w-44'>
                    <Card ele={ele}/>
         </div>
        
      //  return "hello"
      })
    
    }
  return (
    <>
    <div className='bg-black overflow-auto h-screen text-white'>
        {/* <button className='bg-amber-300 rounded cursor-pointer px-2 py-2 text-white  active:scale-95 mb-3 inline-block' onClick={getData}>get Data</button> */}
      <div className='flex flex-wrap gap-4  w-full bg-black'>
      {printUserdata}
    </div>
    <div className='flex justify-center items-center gap-2 p-4'> 
        
        <button className='bg-amber-400 rounded text-black  px-4 py-2 font-bold hover:scale-105 transition duration-300 cursor-pointer'
          onClick={()=>{
            if(index > 0){
               setIndex(prev=> prev-1)
            }
          }}
       >
        prev
        </button>
          <h4 className='text-white'>{index}</h4>
        <button className='bg-amber-400 rounded text-black cursor-pointer  px-4 py-2 font-bold hover:scale-105 transition duration-300 '
          onClick={()=>{
            setIndex(prev=>prev+1)
          }}
        >
          next
          </button>

      
     </div>
    </div>
    
   
</>

  )
}

export default Galleryui