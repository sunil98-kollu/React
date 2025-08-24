import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Header from './Header' 
import HooksUseState from './hooksUsestate'
import HookUseEffect from './HookUseEffect'
import UseRefComponent from './UseRefComponent'
import HookCreateContext from './HookCreateContext'
import UseReducercomp from './UseReducercomp'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
      </Routes>
    </BrowserRouter> */}
  <HooksUseState />
  <HookUseEffect/>
  <UseRefComponent/>
<HookCreateContext/>
<UseReducercomp/>
  </StrictMode>,
)
