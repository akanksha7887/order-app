import React from 'react'
import SpicesCard from './SpicesCard';
import "./Card.css";

export default function Spices({addToCart}) {
    const cereals = [
    {name:"Chili",price:60,image:"/img/rice.jpg"},
    {name:"sss",price:45,image:"/img/wheat.jpg"},
    {name:"Oats",price:120,image:"/img/oats.webp"},
    {name:"Cornflakes",price:150,image:"/img/cornflakes.jpeg"}
  ];
  return (
  <div className="container mt-5">
        <h2 className="text-center mb-4">Spices</h2>
  
       <div className="row justify-content-center">
      {cereals.map((item)=>(
        <div className="col-md-3" key={item.name}>
          <SpicesCard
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

