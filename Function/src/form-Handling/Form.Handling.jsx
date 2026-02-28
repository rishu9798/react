import React from 'react'

function FormHandling() {

    const submitHandler =(e)=>{
     e.preventDefault();
     console.log("form submitted");
    }
  return (
    <div>
<form  onSubmit={(e)=>{
    submitHandler(e)
}}>
    <input placeholder='enter name'></input>
    <button>sumbit</button>
</form>
    </div>
  )
}

export default FormHandling;