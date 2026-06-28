import React, { useEffect, useState } from "react";
import Heroslider from "../../component/Heroslider";
import "./home.css";
import Slideproduct from "../../component/Slideproduct/Slideproduct";
import Slideproductloading from "../../component/Slideproduct/slideproductloading";
import Pagetransition from "../../component/Pagetransition";
const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "sports-accessories",
  "sunglasses",
];
function Home() {
  const [products, setproducts] = useState({});
  const [loading, setloading] = useState(true);
  useEffect(() => {
    const fetchproduct = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`
            );
            const data = await res.json();
            return { [category]: data.products };
          })
        );
        const productsdata = Object.assign({}, ...results);
        setproducts(productsdata);
      } catch (error) {
        console.log("errrrrror", error);
      } finally {
        setloading(false);
      }
    };
    fetchproduct();
  }, []);
  console.log(products);
  return (
    <Pagetransition>
      <div>
        <Heroslider />
        {loading
          ? categories.map((category) => {
              <Slideproductloading key={category} />;
            })
          : categories.map((category) => {
              return (
                <Slideproduct
                  key={category}
                  title={category.replace("-", " ")}
                  data={products[category]}
                />
              );
            })}
      </div>
    </Pagetransition>
  );
}

export default Home;
