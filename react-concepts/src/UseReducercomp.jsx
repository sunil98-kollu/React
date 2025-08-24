import React from 'react'
import { useReducer } from 'react'

  const initialState = { count: 0 };
    const reducer = (state, action) => {
        switch (action) {
            case 'increment':
                return {...state, count: state.count + 1 };
            case 'decrement':
                return { ...state, count: state.count - 1 };
            default:
                return state; // return the current state if action is not recognized
        }
    }
export default function UseReducercomp() {
  
  
  const [state, dispatch] = useReducer(reducer, initialState);


    return (
    <div>
      counter: {state.count}
        <button onClick={() => dispatch('increment')}>Increment</button>
        <button onClick={() => dispatch('decrement')}>Decrement</button>

    </div>
  )
}
/*
use context to avod prop driling 
usereduce state behiviour is limiting for componet level, state behaviour ni global ga provide cheyadaniki use reduce
state behiviour want to provide multile componet need to use usereduser 

syntax
const [state, dispatch] = useReducer(reducer, initialArg);
reduce returns as output as state ,dispatch


state will display values 
diapatch perform action 
reducer is a function that takes two arguments, state and action
initialArg is the initial state value
reducer function is used to update the state based on the action dispatched
reducer function should return the new state based on the action type


*/