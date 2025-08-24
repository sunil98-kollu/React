import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
import VisitorDashbord from './VisitorDashbord.jsx'
import AdminDashBoard from './AdminDashBoard.jsx'
import './style.css'

const stObj={
  stId:1,
  stName:'ram',
  marks:{
    ph:30,
    ch:20,
    ma:40
  }
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    welcome
    {/* <Home id='1' name='ram'/> */}
     <VisitorDashbord></VisitorDashbord>
     <AdminDashBoard></AdminDashBoard>
    <Home studentDetails={stObj}/>
  </StrictMode>,
)
// ela data pass avudhi 
// const props={
//   studentDetails: {
//     stId:1,
//   stName:'ram',
//   marks:{
//     ph:30,
//     ch:20,
//     ma:40
//   }
// }
// }
/*
vite /normal react

npm start  normal
 npm run dev   vite
 package .jon recact script 
 here vite ScriptProcessorNode

 folder structure 
 public folder lo index.html page is avaliable
 vite lo root itelf lo index.html 
 
 
 inline css 
inine css with objects 
global css (create a file and import and use in specific tag)

module css (no need for import and export )
import styles from './AdminDashboard.module.css'

//probs

: are objects  pass data one componet t o another 
props are immutable,  read only , not rewrite data 


 */
