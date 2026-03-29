import React from 'react'
import VegetableFruitcard from './VegetableFruitcard';
import "./Card.css";

export default function VegetablesFruits(addToCart) {
    const cereals = [
    {name:"Carrot",price:60,image:"/img/carrot.jpeg"},
    {name:"Bitroot",price:45,image:"/img/bet.webp"},
    {name:"Tomato",price:120,image:"/img/tomato.jpeg"},
    {name:"Potato",price:150,image:"/img/potato.jpeg"},
        {name:"Spinch",price:29,image:"/img/spinch.jpeg"},
          {name:"LadyFinger",price:29,image:"/img/ladyfinger.jpeg"},
            {name:"BottleGuard",price:29,image:"/img/bottleguard.jpeg"},
  ];
  return (
<div className="container mt-5">
      <h2 className="text-center mb-4">Vegetable And Fruits</h2>

     <div className="row justify-content-center">
    {cereals.map((item)=>(
      <div className="col-md-3" key={item.name}>
        <VegetableFruitcard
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
