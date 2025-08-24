import React from 'react'

export default function PerformanceThrotlingDebouncing() {
   
    const loadData=async()=>{
     const resp=await fetch('https://jsonplaceholder.typicode.com/users')
     const data=resp.json()
     console.log(data)
    }
   
    const hanleClicked= ()=>{
 console.log('first')
  console.log('2nd')
   console.log('3rd')
   setTimeout(()=>{
    console.log('set first')
   },2000)
   loadData()
   }
  
   // throtling
   let isClicked=false
   const handleThrotling=()=>{
    if(!isClicked){
      isClicked=true
          console.log('Trueclicked')
    setTimeout(()=>{
      isClicked=false
    },5000)
        }

   }
   // reusablethrotling
   // 1st time it will print ext time click after 4000 msec it will print 
const trot=(mainfunc,delay)=>{
   let isClicked=false
   return ()=>{
    if(!isClicked){
      isClicked=true
      mainfunc()
    setTimeout(()=>{
      isClicked=false
    },delay)
        }
   }
}
    // deboince
    let timeId=null
    const handleDbounce=()=>{
      clearInterval(this.timeId)
      const timeId= setInterval(()=>{
      console.log('dbounce')
      },3000)
     
    }
    return (

    <div>
      <button onClick={hanleClicked}>clickme set</button>
   {/* throtling */}
         <button onClick={handleThrotling}>clickme Throtling</button>
         <button onClick={trot(()=>console.log('clicled resue',3000))}>clickme ThrotlingReuse</button>
   {/* debouncing */}
<button onclick="handleLoadData()">Click</button>
    </div>
  )
}
/*
event loops 

handling async operation 
(js is single threaded application) 
execute callbacks continue to execute other code

Call Stack: Executes synchronous code one by one.(js is signle thredd application)

Web APIs: Browser handles async tasks like setTimeout, fetch.

Callback Queue / Task Queue: Stores async callbacks once complete.

.....................................                     settimeout       fetch 
setTimeout(()=>{                                 
    console.log('set first')                             localstorage  sessiontimeout
   },2000)                                                   
   display();                                                   webApis
       console.log('set first')
       
       callstack
..................................
 

                        |
                event loop                                    setTimeout(()=>{                                 
                                                                  console.log('set first')                             localstorage  sessiontimeout
                                                                              },2000)  
    Throtling: like settimeOut(to avoid unnessaey req to server )

  req will send server user stop cliclking last click 
                                                                               task queue


Debouncing : settimeinterval you need to wait 
searchbar i am typing 
 */