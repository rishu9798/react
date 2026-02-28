import React,{useState} from 'react'

function Twoway() {

     const [name, setName] = useState();

     const submitHandler =(e)=>{
     e.preventDefault();
     console.log(`form submitted by ${name}`);
     setName('')
    }
return (
<div>
  <form  onSubmit={(e)=>{
            submitHandler(e)
           }}>
    <input
    type='text'
    value={name}
    onChange={(e)=>{
        // console.log(e.target.value)
        setName(e.target.value)}}
    placeholder='enter name'>
    </input>
    <button>sumbit</button>
</form> 

 </div>
  )
}

export default Twoway;