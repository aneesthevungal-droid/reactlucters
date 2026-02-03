import { useContext } from "react";
import { counterContext } from "./Condext/Counter";

function Viwe(){

    const {count}=useContext(counterContext)

    return(
        <div>
           {count}
        </div>


    )
}

export default Viwe;