import React, { useContext } from "react";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { FaShare } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { Cartcontext } from "../context/Cartcontext";
import { FaCheck } from "react-icons/fa";
import toast from "react-hot-toast";
function Product({ item }) {
  const navigate = useNavigate();
  const { Cartitems, addtocart, addtofav, favitems, removefromfav } =
    useContext(Cartcontext);
  const isincart = Cartitems.some((i) => i.id === item.id);
  const isinfav = favitems.some((i) => i.id === item.id);
  const handleaddtocart = () => {
    addtocart(item);
    toast.success(
      <div className="toastwrapper">
        <img src={item.images[0]} className="toastimg" />
        <div className="toastcontent">
          <strong>{item.title}</strong>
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
  const handleaddtofav = () => {
    if (isinfav) {
      removefromfav(item.id);
      toast.error(`${item.title} removed from favoorites`);
    } else {
      addtofav(item);
      toast.success(`${item.title} added to favoorites`);
    }
  };
  return (
    <div className={`product ${isincart ? "incart" : ""} `}>
      <Link to={`/products/${item.id}`}>
        <span className="statuscart">
          {" "}
          <FaCheck /> incart{" "}
        </span>
        <div className="img-product">
          <img src={item.images[0]} alt={item.title} />
        </div>
        <p className="name-product">{item.title}</p>
        <div className="stars">
          <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfAlt />{" "}
        </div>
        <p className="price">
          {" "}
          <span>{item.price}</span>{" "}
        </p>
      </Link>{" "}
      <div className="icons">
        {" "}
        <span
          className="btncart"
          onClick={() => {
            handleaddtocart();
          }}
        >
          {" "}
          <FaCartPlus />{" "}
        </span>
        <span onClick={handleaddtofav} className={`${isinfav ? "infav" : ""}`}>
          {" "}
          <CiHeart />{" "}
        </span>
        <span>
          <FaShare />{" "}
        </span>
      </div>
    </div>
  );
}

export default Product;
