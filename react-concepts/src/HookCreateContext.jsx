import React from 'react'
import { createContext } from 'react'
import HookShowContext from './HookShowContext'

export const layoutContext=createContext()

export default function HookCreateContext() {
  
  
  return (
    <div>
      <layoutContext.Provider value={'hi hello context'}/>
      <HookShowContext/>
    </div>
  )
}
/*
created contect 
created the provider

*/