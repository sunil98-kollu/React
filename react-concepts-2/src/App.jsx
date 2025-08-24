import {React,createContext,useCallback,useEffect, useState} from 'react'
import About from './About'
import Home from './Home'
import UseCallBackHook from './UseCallBackHook';
import ReactQuery from './ReactQuery';
import {QueryClient} from '@tanstack/react-query'
import { QueryClientProvider } from '@tanstack/react-query';
import{ReactQueryDevtools} from '@tanstack/react-query-devtools'
import PerformanceThrotlingDebouncing from './PerformanceThrotlingDebouncing';

//all query client data fetch and store this queryclicnet variable
export  const queryClient =new QueryClient();

export const myContext = createContext();



export default function App() {
const [about, setabout] = useState([]);
 useEffect(()=>{
       loadData();
   },[])
   const loadData=async ()=>{
       const response = await fetch('https://jsonplaceholder.typicode.com/todos');
       const data = await response.json();
       setabout(data);
   }

   // call back hook
   const [counter,setCounter] = useState(0);
   const handleClick = useCallback(() => {
       console.log('Button ');
       setCounter(counter + 1);
   }, []);

  //

  return (
    < >
      {/* <p style={{color:'blue',fontWeight:'bold'}}>Hii App Component </p>
      <myContext.Provider value={{about}}>
        <div style={{ display: 'flex', gap: '80px', background: 'lightgreen' }} >
             <About />
             <Home />
             </div>
       </myContext.Provider> */}
    <UseCallBackHook counter={counter} onClick={handleClick} />
    
    <QueryClientProvider client={queryClient}>
       <ReactQuery/>
       <ReactQueryDevtools/>
    </QueryClientProvider>
    <PerformanceThrotlingDebouncing/>
    </>
  )
}
