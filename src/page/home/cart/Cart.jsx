import React, { useContext } from "react";
import { Cartcontext } from "../../../component/context/Cartcontext";
import { FaTrashAlt } from "react-icons/fa";
import "./cart.css"
import Pagetransition from "../../../component/Pagetransition";
function Cart() {
  const { Cartitems, Increaseqountity,decreasequantity,removefromcart } = useContext(Cartcontext);
  console.log(Cartitems);
  const total=Cartitems.reduce((acc,item)=>{
   return acc + item.price*item.quantity
  },0)
  return (
    <Pagetransition>
    <div className="checkout">
      <div className="ordersummary">
        <h1>Order Summary</h1>
        <div className="items">
        {Cartitems.length === 0 ? (
          <p>Your Cart is Empty.</p>
        ) : (
          Cartitems.map((item, index) => {
          return( <div className="itemcart" key={index}>
              <div className="image-name">
                {console.log(item)}
              <div className="imgitem">  <img src={item.images[0]} alt={item.title} /></div>
                <div className="content">
                    <h4>{item.title}</h4>
                    <p className='priceitem'>${item.price}</p>
                    <div className="quantitycontrol">
                        <button onClick={()=>{
                          decreasequantity(item.id)
                        }}>-</button>
                        <span className="quantity">{item.quantity}</span>
                        <button onClick={()=>{
                          Increaseqountity(item.id)
                        }}>+</button>
                    </div>
                </div>
              </div>
                <button className="deletitem" onClick={()=>{
                  removefromcart(item.id)
                }}><FaTrashAlt /></button>
            </div>
          ) })
        )}
        </div>
        <div className="bottomsummary">
            <div className="shoptable">
                <p>Total:</p>
                <span className="totalcheckout">${total.toFixed(2)}</span>
            </div>
            <div className="bottomdiv">
                <button type="submit">Place Order</button>
            </div>
        </div>
      </div>
    </div></Pagetransition>
  );
}

export default Cart;
