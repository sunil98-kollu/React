import React, { useEffect } from 'react'
import { useState } from 'react'
export default function HookUseEffect() {
 const [user, setUser] = useState([])
 const [counter,setCounter]= useState(0)

 
 useEffect(()=>{
fetchData()
 },[counter])
 // pass dependency 
 //empty dependcy only one time call 
 // array of dependcy
 const fetchData=async()=>{
    const response=await fetch('https://jsonplaceholder.typicode.com/posts')
     const data=await response.json()
     setUser(data)
}
    return (
    <div>
        <button onClick={()=>setCounter(counter+1)}>Incrt</button>
        {
      user.map(item=><div key={item.id}>{item.name}</div>)
        }
      </div>
  )
}

/*
useEffect is a hook that allows you to perform side effects in function components.
* It runs after the component renders and can be used for tasks like data fetching, subscriptions, or manually changing the DOM.

* It takes two arguments: a function to run and an optional array of dependencies.
* If the array is empty, the effect runs only once after the initial render.
* If the array contains variables, the effect runs whenever those variables change.
* If no array is provided, the effect runs after every render.
* It can return a cleanup function to clean up resources when the component unmounts or before the effect runs again.

useeffect identify state varible it will trigring

declere all usestate or useeffect to provide top of scope 

useEfrect always handle async operations 
  will triger whne componet isload into browser immedialty this function will execute 

  use effect will use  side effect ,(comunicate state var ,update state var to  use useefect)
nodependency  : call multiple timens call 
[] dependency : when componet loading into browser it will call
 dependency array : first time it til eill call , next time when we click someting it will call


 ......

//useeffect by default provide async , no need to mention  separatly 

below wrong

 useEffect(async()=>{
    fetchData()
 })
 if anywher state not manupulate properly use prestate

caling Api once using useeffect 
how to call api in react with example code

 */
