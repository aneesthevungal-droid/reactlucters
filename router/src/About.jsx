import {useNavigate} from 'react-router-dom'


function About (){
    const navigate = useNavigate()


    return(
        <div>
            <h2>home</h2>
            <button onClick={()=>{
                navigate('/prodect')
            }}>go to Prodect</button>
        </div>
    )
}

export default About;