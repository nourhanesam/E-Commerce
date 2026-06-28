import { Route, Routes } from "react-router-dom";
import Bottomheader from "./header/Bottomheader";
import Topheader from "./header/Topheader";
import Home from "./page/home/home";
import Productdetails from "./page/home/productdetails/Productdetails";
import Cart from "./page/home/cart/Cart";
import { Toaster } from "react-hot-toast";
import Scrolltotop from "./component/Scrolltotop.jsx";
import { AnimatePresence } from "framer-motion";
import Categorypage from "./page/home/categorypage/Categorypage.jsx";
import Searchresults from "./page/home/Searchresults.jsx";
import Fav from "./page/home/Fav/Fav.jsx";

function App() {
  return (
    <>
      <header>
        <Topheader />
        <Bottomheader />
      </header>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#e9e9e9",
            borderRadius: "5px",
            padding: "14px",
          },
        }}
      />
      <Scrolltotop/>
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products/:id" element={<Productdetails />} />
          <Route path="/cart" element={<Cart />} />
            <Route path="/fav" element={<Fav />} />
                    <Route path="/search" element={<Searchresults />} />
          <Route path="/category/:category" element={<Categorypage/>} />
        </Routes>
      </AnimatePresence>
        

    </>
  );
}

export default App;
