import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import "./header.css";
import { Cartcontext } from "../component/context/Cartcontext";
import Searchbox from "./Searchbox";
function Topheader() {
  const { Cartitems,favitems } = useContext(Cartcontext);
  return (
    <div className="topheader">
      <div className="container">
        <Link className="logo" to="/">
          <img src={process.env.PUBLIC_URL + "/img/logo.png"} alt="logo" />
        </Link>
 <Searchbox/>
        <div className="headericons">
          <div className="icon">
           <Link to="/fav">
            <FaRegHeart />
            <span className="count">{favitems.length}</span></Link>
          </div>
          <div className="icon">
            <Link to="/cart">
            <TiShoppingCart />
            <span className="count">{Cartitems.length}</span></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Topheader;
