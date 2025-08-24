import React from 'react'
import { layoutContext } from './HookCreateContext';
import { useContext } from 'react';
export default function HookShowContext() {
    const values= useContext(layoutContext);

  return (
    <div>
      hook show
      {values}
    </div>
  )
}
