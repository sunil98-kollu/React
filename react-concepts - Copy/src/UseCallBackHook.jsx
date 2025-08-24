import React, { memo } from 'react'

 function UseCallBackHook({counter, onClick}) {
    console.log('buttonclicked callback')
    return (
    <div>
      <p>hi usecallbaack</p>
      <p>Counter: {counter}</p>
    <button onClick={onClick}>Click Me</button>
    </div>
  )
}

export default memo(UseCallBackHook);
/*
to avoid unnessary  rerendering

lifecycle methods in react component
mounting
updating
unmount


forms 

control : control by virtual dom
uncontroll: uncontrolled by virtual dom(using useRef hook )

serverside comunication: axios, fetch

const newUser={
  id: 123,
  title: 'New Todo',
}
const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
  method: 'POST',
  body:JSON.stringify(newUser)
});
const data = await response.json();


post get put delete in url parameter id need to pass as put and delete ,get


fetch is default serever side communication

Axios is a promise-based HTTP client for the browser and Node.js
3rd party libraries can be used to simplify HTTP requests and handle responses more easily.
Axios by default use fetch

fetch('https://jsonplaceholder.typicode.com/todos', {
  method: 'POST',
  body: JSON.stringify(newUser)
});
axios.post('https://jsonplaceholder.typicode.com/todos', newUser);
axios.get('https://jsonplaceholder.typicode.com/todos/1');  
no need to convert as json , Axios will handle it for you return as data 



*/
