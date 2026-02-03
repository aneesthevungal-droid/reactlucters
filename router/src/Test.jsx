function Test(){

    const arr = [1,20,7,0.5,3,10]




    return(
       <ul>
         {
          arr.map((num=>{
            return(
                <li>{num}</li>
            )
          }))
         }

       </ul>
    )
}

export default Test