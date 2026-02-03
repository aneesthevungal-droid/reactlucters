import { useContext } from "react";
import { counterContext } from "./Condext/Counter";

function Button(){
    
    const {count,incriment,dicriment}=useContext(counterContext)

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={incriment}>Add</button>
            <button onClick={dicriment}>Mines</button>
        </div>
    )
}

export default Button;