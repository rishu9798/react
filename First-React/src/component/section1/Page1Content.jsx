import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

function Page1Content() {
  return (
    <div className=' py-10 flex items-center justify-between bg-amber-400 h-[80vh] '>
      {/* Page1Content */}
      <LeftContent/>
      <RightContent/>
    </div>
  )
}

export default Page1Content
