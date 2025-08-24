import React, { useRef } from 'react'

export default function UseRefComponent() {
 
    const customRef=useRef(null)
 const handleChange=()=>{
customRef.current.style.color='red';
 }
    return (
    <div>
      <div ref={customRef}>welcome </div>
      <input type='text' ref={customRef}></input>
    <button onClick={handleChange}>change</button>
    </div>
  )
}
/*
in react some time need to comunicate real dom 
useRef is used to access the real dom
useRef is used to store the value of variable


*/