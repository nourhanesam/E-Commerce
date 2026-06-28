import React, { useContext } from "react";
import { Cartcontext } from "../../../component/context/Cartcontext";
import Pagetransition from "../../../component/Pagetransition";
import Product from "../../../component/Slideproduct/product";

function Fav() {
  const { favitems } = useContext(Cartcontext);
  return (
    <Pagetransition>
      <div className="categoryproducts favoritespage">
        <div className="container">
          <div className="topslide">
            <h2>Your Favorites</h2>
          </div>
          {favitems.length === 0 ? (
            <p>No Favorites Products</p>
          ) : (
            <div className="products">
                {favitems.map((item)=>{
                  return  <Product item={item} key={item.id}/>
                })}
            </div>
          )}
        </div>
      </div>
    </Pagetransition>
  );
}

export default Fav;
