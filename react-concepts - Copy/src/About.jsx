import React from 'react'
import { useContext } from 'react';
import { myContext } from './App';


export default function About() {

   const {about} = useContext(myContext);

  return (
    <div>
      <p style={{color:'blue',fontWeight:'bold'}}>Hi About component </p>
      <div>
       <table border={1} style={{width:'200px'}}>
           <tr>
               <th>Id</th>
           </tr>
           {
              about.map((item)=>(
               <tr>
                   <td>{item.id}</td>
               </tr>
              ))
           }
       </table>
       </div>

    </div>
  )
}
