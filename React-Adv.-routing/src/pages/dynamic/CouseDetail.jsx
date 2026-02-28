import React from 'react'
import { useParams } from 'react-router-dom'

function CouseDetail() {
    const params = useParams();
    console.log(params)
  return (
    <div>
        <h1>{params.id} CouseDetail</h1>
    </div>
  )
}

export default CouseDetail