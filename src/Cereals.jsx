import React from "react";
import CerealCard from "./CerealCard";
import "./Card.css";


export default function Cereals({addToCart}){

  const cereals = [
    {name:"Rice",price:60,image:"/img/rice.jpg"},
    {name:"Wheat",price:45,image:"/img/wheat.jpg"},
    {name:"Oats",price:120,image:"/img/oats.webp"},
    {name:"Cornflakes",price:150,image:"/img/cornflakes.jpeg"}
  ];

  return(
    <div className="container mt-5">
      <h2 className="text-center mb-4">Cereals</h2>

     <div className="row justify-content-center">
    {cereals.map((item)=>(
      <div className="col-md-3" key={item.name}>
        <CerealCard
          product={item}
          addToCart={addToCart}
        />
      </div>
    ))}
  </div>
   {/* Footer */}
      <footer className="footer text-white text-center"
                style={{ backgroundColor: "rgb(153, 133, 160)",position:"fixed",width:"100%" ,bottom:0,padding:"10px",left:0}}>
        <p>© 2026 Super Market | All Rights Reserved</p>
      </footer>

</div>
    
 )

  
}