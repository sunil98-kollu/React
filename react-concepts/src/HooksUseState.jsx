import React, { useState } from 'react'

export default function HooksUseState() {

    const [counter, setCounter] = useState(0)

   const  handleInc = () => {
    //setCounter(counter + 1);
    setCounter(prevState=> prevState + 1);
    setCounter(prevState=> prevState + 1);
}
    return (
        // click button handleinc will call and setcounter func thhrougn updating  to counter variable

    <div>
        {counter}
      <button onClick={handleInc}>Increment</button>
    </div>
  )
}
/*
hooks useState
use untey that is hook
all hooks are need to provide top of func 
with in page itself we can access 

dont use hooks in  loop

hooks  wecan create custom hook 

prevState
* prevState refers to the previous state of a component.
* This parameter allows you to access the previous state value before applying changes


*/