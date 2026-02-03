import { useEffect } from 'react';
import './Home.css'


function Home(){


    useEffect(()=>{
        console.log("FROM HOME")
    },[])

    return(
        <>
         <div className="home-wraper">
            <div className="sugetions-hed">
                <div className='s-d'>
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e00302d428f5c7be.png?q=100" alt="" />
                    <h4>Minuts</h4>
                </div>
                <div className='s-d'>
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/5f2ee7f883cdb774.png?q=100" alt="" />
                    <h4>Mobails&</h4>
                    <h4 className='tb'>Tablets</h4>
                </div>
                <div className='s-d'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3tiB77P3_bANFGIjbwOzgAdwTNusWyqMugg&s" alt="" />
                    <h4>Fation</h4>
                </div>
                <div className='s-d'>
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwXII42_RudcGNQq3HD5YzcrNlvef-ZtOxRw&s" alt="" />
                    <h4>Electronics</h4>
                </div>
                <div className='s-d'>
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e90944802d996756.jpg?q=100" alt="" />
                    <h4>Tvs&Aplinses</h4>
                </div>
                <div className='s-d'>
                    <img src="data:image/jpeg;base64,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" alt="" />
                    <h4>Home&Furnitur</h4>
                </div>
                <div className='s-d'>
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/3c647c2e0d937dc5.png?q=100" alt="" />
                    <h4>Flight Bookings</h4>
                </div>
                <div className='s-d'>
                    <img src="data:image/jpeg;base64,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qVnDQWglswbEQJs4TuOql4jCOLXOAJkWBiw7Di3eeyp6+eOdVDG065kwGimz5Q6SI7/dVaanZnpNC66NSTkW7s2I9IaCBYzyrjC026WkDiRPCj0sopg6ov7mPorAKrVXbGycpyynwvIlbCIisHgREQBERAEREAREQBERAEREAREQBERAEREAREQBERAF0YzB06rdNRocJmCJuu9EBi8wweMpU69Noa+m8PiJ1AOB9On5kAz0svuW4TD1qlI0qRY5jtVUlrgXDSRD5+J06fUZNu62a4hgGwXPSiTxHg/PPjXMqmIxNWrqEBzmtEbtaSGiQenPdRMlxjqBIqDUx5lwBE/zBrgWyOhkH6Ee24/wFl9XegGHrTLm/YGPsqgf8K8LrLjVqlukjTLbHghwHHsuHBkythjBxybM6VRjSBq0hrA4z6rWjUZLvrcwTIIF9lNVrxVYRD4PP4drD3UfAeEG4djKdF3pbcud8WqZLrCDx02XX4c8P16Ndz3loZDh6T8cmQdPF7+6z07lqP2fDnnbfbk7ShKEm58LZeZlPEGX1XYl5ZTe4O0u9LXHdonYdZVn4fyzEMZVD6ZaHBpBJHxNcCBEz1W3dhX7NcI7iT+q+0sCQZc8ntYD7L6KzXTnT4TSxhL7Hz9f6XXDUeP1POW/udBxBcIDH6ukGAf5toU7DUdLWjkACV3IqKWDUyERF6eBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAf/9k=" alt="" />
                    <h4>Food</h4>
                </div>
                <div className='s-d'>
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/64/64/image/e730a834ad950bae.png?q=100" alt="" />
                    <h4>Grocery</h4>
                </div>

            </div>
            <div className='smt-dels'>
                <h2>Best Deals On Smart Phons</h2>
             <div className='smartphon-deals'>
                <div className='smt'>
                    <img src="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/o/d/1/-original-imahggetmzzanrty.jpeg?q=60" alt="" />
                    <p>Apple Iphon 16</p>
                    <h5>From 55,999*</h5>
                </div>
                <div className='smt'>
                    <img src="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/f/a/6/-original-imahfz2tnafhmagr.jpeg?q=60" alt="" />
                    <p>Galaxy s24 5g</p>
                    <h5>From 40,999</h5>
                </div>
                <div className='smt'>
                    <img src="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/z/u/l/-original-imahhqjwyzsjyfvn.jpeg?q=60" alt="" />
                    <p>Motrola G-57 Power</p>
                    <h5>Just 13,999</h5>
                </div>
                <div className='smt'>
                     <img src="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/j/x/j/-original-imahbfmdgpjvgecg.jpeg?q=60" alt="" />
                     <p>Moto Edg</p>
                     <h5>From 18,999*</h5>
                </div>
                <div className='smt'>
                     <img src="https://rukminim2.flixcart.com/image/240/240/xif0q/mobile/m/n/v/-original-imahavdveeghweea.jpeg?q=60" alt="" />
                     <p>Vivo T4x 5g</p>
                     <h5>From 14,999*</h5>
                </div>
                <div className='smt-ad'>
                    <img src="https://rukminim2.flixcart.com/fk-p-flap/1060/1620/image/ce3cf81edb760559.jpg?q=60" alt="" />
                </div>
                
                
             </div>
            </div>
            
            <div className='ad-card'>
                <div>
                   
                <img src="https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/ad4c954fab51c5cf.jpg?q=60" alt="" />
                <img src="https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/262733226e270a0d.jpg?q=60" alt="" />
                <img src="https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/753e6f089681b84d.jpg?q=60" alt="" />
                <img src="https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/e426f99ff1da1ba2.jpg?q=60" alt="" />
                <img src="https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/fae6cb0bff9ac263.jpg?q=60" alt="" />
                <img src="https://rukminim2.flixcart.com/fk-p-flap/1040/560/image/7453073f37cb593b.jpg?q=60" alt="" />
               
                </div>
            </div>
            <div className='f-ad'>
               <img src="https://rukminim2.flixcart.com/fk-p-flap/3200/700/image/023aa060cf896d38.jpg?q=60" alt="" />
            </div>

         </div>
        
        
        </>
    )
}

export default Home;