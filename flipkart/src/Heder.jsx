import './Heder.css'


function Heder(){
    return(
        <>
       <nav>
        <img className='logo' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcIX8HGp0yGjWL5VFEcuva-TbEZnlPIdTVaw&s" alt="" />
        <input type="search" name="" id="" placeholder="Serch Here..."/>
        <button><span>👤</span>Login</button>
        <button><span>🛒</span>Cart</button>
        <p><span>🏪</span>Becom Seller</p>
        <button className='menu-dots'><img className='menu' src="https://cdn-icons-png.flaticon.com/128/7794/7794505.png" alt="" /></button>
       </nav>
        
        
        </>
    )
}

export default Heder;