import { createContext,useState } from "react";

export const counterContext = createContext()

export const CounterProvider =({children})=>{
      const [count, setCount] = useState(0)

      const incriment = ()=>{
        setCount(count+1)
      }

      const dicriment=()=>{
        setCount(count-1)
      }



      return(
      <counterContext.Provider value={{count,incriment,dicriment}}>
          {children}
      </counterContext.Provider>
      )
}