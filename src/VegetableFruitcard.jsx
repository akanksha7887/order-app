
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function VegetableFruitcard({product,addToCart}) {
     const [qty, setQty] = useState(1);
          const navigate = useNavigate();
        
          const totalPrice = product.price * qty;
        
          const handleAddToCart = () => {
            addToCart(product, qty);
            navigate("/cart"); 
          };
  return (
    <div className="card cereal-card m-2 shadow"
    style={{width:"100%"}}>
   
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ height: "150px", objectFit: "cover" }}
      />
 <div className="card-body d-flex flex-column justify-content-between">
        <div>
          <h5 className="card-title">{product.name}</h5>
          <p className="card-text">₹{product.price} / kg </p>
        </div>
<div className="d-flex align-items-center mt-2">
          <select
            className="form-select me-2"
            style={{ width: "70px" }}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
          >
            <option value={1}>1 kg</option>
            <option value={2}>2 kg</option>
            <option value={5}>5 kg</option>
          </select>

          <button
            className="btn btn-warning"
            onClick={handleAddToCart}
          >
            Add
          </button>
        </div>
         <p className="mt-2 mb-0 text-end">Total: ₹{totalPrice}</p>
      </div>
    </div>
  )
}

