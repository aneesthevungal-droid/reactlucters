import { useEffect, useState } from "react";
import "./Prodects.css";

function Prodects() {
  return (
    <>
      <Top />
      <div className="pr">
        <Filters />
        <AllProdects />
      </div>
    </>
  );
}
function Top() {
  return (
    <>
      <div className="prts-hed">
        <p>Electronics</p>
        <p>Tvs&Aplynses</p>
        <p>Men</p>
        <p>Women</p>
        <p>Baby & Kids</p>
        <p>Hom & Furniture</p>
        <p>Sports ,Books, More</p>
        <p>Flyghts</p>
        <p>Offer Zon</p>
        <p>Grocery</p>
      </div>
    </>
  );
}

function Filters() {
  const filters = [
    { catcgory: "mens Cloth" },
    { catcgory: "women Cloth" },
    { catcgory: "womens Jwelers" },
    { catcgory: "mens waches" },
  ];
 
  
  return (
    <>
      <div className="Filters">
        <h1>filters</h1>
        <hr />
        <div>
            
            {
                filters.map((flt)=>{
                    return(
                        <>
                         <Accordian
                         catagory={flt.catcgory}
                         
                         />

                        </>
                    )
                })
            }
        </div>

      </div>
    </>
  );
}
function Accordian({catagory}){
   const [isopen,setIsopen]= useState(true)
   
   function handelToggl(){
    setIsopen((isopen)=> !isopen)
   }
  

    return(
        <>
       
        {isopen &&
        
        <div>
           <p>{catagory}</p> 
        </div>
        }
       
       </>  
    )
}

function AllProdects() {
  const [prodects, setProdect] = useState([]);

  async function allprodectapi() {
    const req = await fetch("https://fakestoreapi.com/products");
    const res = await req.json();
    setProdect(res);
  }

  useEffect(() => {
    allprodectapi();
  }, []);

  return (
    <>
      <div className="all-p">
        {prodects.map((pr) => {
          return (
            <div className="card-body">
              <ProdectCard
                title={pr.title}
                image={pr.image}
                price={pr.price}
                catagory={pr.category}
              />
            </div>
          );
        })}
      </div>
    </>
  );
}

function ProdectCard(props) {
  return (
    <div>
      <h5>{props.title}</h5>
      <img className="p-card-im" src={props.image} alt="" />
      <h5>{props.price}</h5>
      <p>{props.catagory}</p>
      <button className="cart-btn">Add To Cart</button>
    </div>
  );
}

export default Prodects;
