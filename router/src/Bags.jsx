import { useNavigate } from "react-router-dom";


function Bags(){
 const navigate = useNavigate()

  return(
    <>
    <p>Bags</p>
    <button onClick={()=>{
        navigate(`/bag/${1}`)
    }}>Go To Prodect 1</button>
    </>
  )
}

export default Bags;