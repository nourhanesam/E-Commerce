import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./productdetails.css";
import Slideproduct from "../../../component/Slideproduct/Slideproduct";
import Productloading from "./Productloading";
import Slideproductloading from "../../../component/Slideproduct/slideproductloading";
import Productimges from "./Productimges";
import Productinfo from "./Productinfo";
import Pagetransition from "../../../component/Pagetransition";
function Productdetails() {
  const { id } = useParams();
  const [product, setproduct] = useState(null);
  const [relatedproducts, setrelatedproducts] = useState([]);
  const [loadingrelatedproducts, setloadingrelatedproducts] = useState(true);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    const fetchdata = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setproduct(data);
        setloading(false);
      } catch (error) {
        console.log("errrrorrrr", error);
      }
    };
    fetchdata();
  },);
  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => setrelatedproducts(data.products))
      .catch((error) => {
        console.log("errrrorr", error);
      })
      .finally(() => {
        setloadingrelatedproducts(false);
      });
  }, [product?.category]);
  if (loading) {
    return <Productloading/>;
  }
  if (!product) {
    return <p>Not Found</p>;
  }

  return (
    <Pagetransition key={id}>
    <div>
      <div className="itemdetails">
        <div className="container">
         <Productimges product={product}/>
          <Productinfo product={product}/>
        </div>
      </div>
      {loadingrelatedproducts ? (
        <Slideproductloading/>
      ) : (
        <Slideproduct
          key={product.category}
          title={product.category.replace("-", " ")}
          data={relatedproducts}
        />
      )}
    </div></Pagetransition>
  );
}

export default Productdetails;
