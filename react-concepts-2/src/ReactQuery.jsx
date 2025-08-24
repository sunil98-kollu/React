import { useQuery } from '@tanstack/react-query'
import React from 'react'


export default function ReactQuery() {
  //create func to fetch data ffrom server 
  async function fetchUers(){
    const resp=await fetch('https://jsonplaceholder.typicode.com/users')
   return resp.json()
}
  //use query 
 // query func,query key
 //when fetch user hit and get resp, resp stors into  data variable 
 //const {data}=useQuery({   {data:users}   alise name in html can  map like this users?.map 
 const {data}=useQuery({
queryKey:['users'],
queryFn:fetchUers
  })
    return (
    <div>
      {
        // data?.map(item=>(
        //     <div> {item.name}</div>
        // ))
      }
    </div>
  )
}


/*
 
Tanstack query (react query :)
powerfll data fetching and state management library for react 

instead of fetching data manually usinig UseEffect,useState and axios/fetch , react query  gives you declarative and automatic approach


*/