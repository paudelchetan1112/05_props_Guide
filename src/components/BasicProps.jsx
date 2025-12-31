import React from 'react'
import { useState } from 'react'


function Button ({text, color, size, onClick, disabled}){
    return (
        <button onClick={onClick} disabled={disabled} className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${size==='small'?'text-sm px-4 py-1':''}

        ${size==='large'?'text-lg px-8 py-3':''}
           ${color==='primary'?'bg-blue-500 text-white hover:bg-blue-600':''}
             ${color==='secondary'?'bg-gray-500 text-white hover:bg-gray-600':''}
          ${color==='danger'?'bg-red-500 text-white hover:bg-red-600':''}
          ${color==='success'?'bg-green-500 text-white hover:bg-green-600':''}
          ${disabled ? 'opacity-50 cursor-not-allowed ':'cursor-pointer'}
        `}>{text}</button>
    )
}
const BasicProps = () => {
    const[clickCount, setClickCount]=useState(0)
  return (
    <section className="text-white p-8 rounded-xl bg-white shadow-2xl">
    <h2 className="text-3xl font-bold mb-4  mb-4 text-gray-800">Basic Props</h2>
    <p className="text-gray-800">Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto quam corrupti doloribus, corporis pariatur quod laboriosam fugiat quo. Sed, omnis?</p>

    <div className="space-y-4">
        <h2>different colors</h2>
        <div className="flex flex-wrap gap-3">

            <Button text={`Primary button ${clickCount}`} color="primary" size="small" onClick={()=>setClickCount(prev=>prev+1)}/>
                <Button text={`Secondary button ${clickCount}`} color="secondary" size="small" onClick={()=>setClickCount(prev=>prev+1)}/>
                     <Button text={`Danger button ${clickCount}`} color="danger" size="small" onClick={()=>setClickCount(prev=>prev+1)}/>
                          <Button text={`Success button ${clickCount}`} color="success" size="small" onClick={()=>setClickCount(prev=>prev+1)}/>
            <Button text={`large ${clickCount}`} color="success" size="large" onClick={()=>setClickCount(prev=>prev+1)}/>                 
        </div>

    </div>
    </section>
  )
}

export default BasicProps
