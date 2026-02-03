import {useParams} from "react-router-dom"
import { useNavigate } from "react-router-dom"


function Bag(){

    const navigate = useNavigate()

    const params = useParams()
    console.log(params)
    const bagid = params.bagid
    return(
          <div>
            <p>Bag</p>
            <button onClick={()=>{
                navigate(-1)
            }}>Back</button>
          </div>
    )
}


export default Bag;