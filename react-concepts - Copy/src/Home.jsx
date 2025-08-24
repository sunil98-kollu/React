import React from 'react'
import { myContext } from './App';
import { useContext } from 'react';

export default function Home() {
  const {about} = useContext(myContext);
  return (
    <div>
      <p style={{color:'blue',fontWeight:'bold'}}>Hi Home component</p>
        <div>
       <table border={1} style={{width:'200px'}}>
           <tr>
               <th>title</th>
           </tr>
           {
              about.map((item)=>(
               <tr>
                   <td>{item.title}</td>
               </tr>
              ))
           }
       </table>
       </div>
    </div>
  )
}
