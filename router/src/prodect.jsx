import { useNavigate } from 'react-router-dom'


function Prodect (){
    const navigatate = useNavigate()

    return(
       <div>
           <h2>Prodects</h2>
           <button onClick={()=>{
             navigatate('/')
           }}>Go to Home</button>
       </div>
    )
}

export default Prodect;