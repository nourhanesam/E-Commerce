import React, { useContext } from "react";
import { CiHeart } from "react-icons/ci";
import { FaShare, FaStar, FaStarHalfAlt } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { Cartcontext } from "../../../component/context/Cartcontext";
import toast from "react-hot-toast";
import {  useNavigate } from "react-router-dom";

function Productinfo({ product }) {
    
 const { Cartitems, addtocart, addtofav, favitems, removefromfav  } = useContext(Cartcontext); 
 const isincart = Cartitems.some((i) => i.id === product.id);
  const navigate = useNavigate();
  const handleaddtocart = () => {
    addtocart(product);
    toast.success(
      <div className="toastwrapper">
        <img src={product.images[0]} className="toastimg" />
        <div className="toastcontent">
          <strong>{product.title}</strong>
          added to cart
          <div>
            <button
              className="btn"
              onClick={() => {
                navigate("/cart");
              }}
            >
              View Cart
            </button>
          </div>
        </div>
      </div>,
      { duration: 3500 }
    );
  };
    const isinfav = favitems.some((i) => i.id === product.id);
    const handleaddtofav = () => {
    if (isinfav) {
      removefromfav(product.id);
      toast.error(`${product.title} removed from favoorites`);
    } else {
      addtofav(product);
      toast.success(`${product.title} added to favoorites`);
    }
  };
  return (
    <div>
      <div className="detailsitem">
        <h1 className="name">{product.title}</h1>
        <div className="stars">
          <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />{" "}
        </div>
        <p className="price">${product.price} </p>
        <h5>
          Availability : <span>{product.availabilityStatus}</span>
        </h5>
        <h5>
          Brand : <span>{product.brand}</span>
        </h5>
        <p className="desc">{product.description}</p>
        <h5 className="stock">
          <span>Hurry Up!Only {product.stock}Products left in stock.</span>{" "}
        </h5>
        <button className={`btn ${isincart ? "incart" : ""}`} onClick={()=>{
           handleaddtocart()
        }}>
         {isincart? "item in card":" Add to cart"} <TiShoppingCart />
        </button>
        <div className="icons">
          <span onClick={handleaddtofav} className={`${isinfav ? "infav" : ""}`}>
            {" "}
            <CiHeart />{" "}
          </span>
          <span>
            <FaShare />{" "}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Productinfo;
