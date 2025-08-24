import React from 'react'
import StudentMarks from './StudentMarks' 

// export default function Home({id,name,age=30}) {
//   // console.log(probs.name)

//   //const{id,name}=probs
//     // let a=11;
//     // let b=22;
//     // let c=a+b;
//     // let loc='welcome to hyd'
//   return (
//     <div>
//       {/* hii{c} 
//       <br/>
//       {10+11}
//       <br/>
//       {`welcome to ${loc}`}
//       {console.log('hi console')} */}
//      <br></br>
//     {/* {probs.id}
//     <br></br>
//     {probs.name} */}
// <br></br>
// {/* destructur */}
//     {id}
//     {name}
//     {age}
//     <br></br>
//       <>
//       this is fragment ,remove unnessary tag names
//       </>
//     </div>
//   )
// }

export default function Home(studentDetails){
//console.log(props.studentDetails)
   return (
  <div>
{/* {props.studentDetails.stName} */}
{studentDetails.stName}
{ <StudentMarks markObj={studentDetails.marks}/> }
  </div>
  )
}

/*
const props={
markObj:{
 ph:30,
    ch:20,
    ma:40
}
}
*/