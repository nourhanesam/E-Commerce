import React, { useEffect, useState } from "react";
import { createContext } from "react";
export const Cartcontext = createContext();
export default function CartProvider({ children }) {
  // fav=======================
  const [favitems, setfavitems] = useState(() => {
    const savedfav = localStorage.getItem("favitems");
    return savedfav ? JSON.parse(savedfav) : [];
  });
  const addtofav = (item) => {
    setfavitems((prev) => {
      if (prev.some((i) => i.id === item.id)) {
        return prev;
      } else {
        return [...prev, item];
      }
    });
  };
  useEffect(() => {
    localStorage.setItem("favitems", JSON.stringify(favitems));
  }, [favitems]);

  const removefromfav = (id) => {
 setfavitems((prev)=>{
  return prev.filter((i)=> i.id!== id);
 })
  };

  // cart======================
  const [Cartitems, setCartitems] = useState(() => {
    const savedcart = localStorage.getItem("cartitems");
    return savedcart ? JSON.parse(savedcart) : [];
  });
  const Increaseqountity = (id) => {
    setCartitems((previtems) =>
      previtems.map((item) => {
        return item.id === id ? { ...item, quantity: item.quantity + 1 } : item;
      })
    );
  };
  const decreasequantity = (id) => {
    setCartitems((previtems) =>
      previtems.map((item) => {
        return item.id === id
          ? { ...item, quantity: item.quantity === 1 ? 1 : item.quantity - 1 }
          : item;
      })
    );
  };
  const removefromcart = (id) => {
    setCartitems((previtems) =>
      previtems.filter((item) => {
        return item.id !== id;
      })
    );
  };

  const addtocart = (item) => {
    setCartitems((previtems) => [...previtems, { ...item, quantity: 1 }]);
  };
  useEffect(() => {
    localStorage.setItem("cartitems", JSON.stringify(Cartitems));
  }, [Cartitems]);
  return (
    <Cartcontext.Provider
      value={{
        Cartitems,
        addtocart,
        Increaseqountity,
        decreasequantity,
        removefromcart,
        addtofav,
        favitems,
        removefromfav,

      }}
    >
      {children}
    </Cartcontext.Provider>
  );
}
