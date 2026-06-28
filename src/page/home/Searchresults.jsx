import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Pagetransition from "../../component/Pagetransition";
import Product from "../../component/Slideproduct/product";
import Slideproductloading from "../../component/Slideproduct/slideproductloading";

export default function Searchresults() {
  const query = new URLSearchParams(useLocation().search).get("query");
  const [results, setresults]=useState([])
  const [loading, setloading]=useState(true)
  console.log(results);
  useEffect(() => {
    const fetchresults = async () => {
      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${query}`
        );
        const data = await res.json();
        setresults(data.products ||[])
      } catch (error){
        console.log("search errrorrrr",error)
      }finally{
        setloading(false)
      }
      
    };
    if(query){
        fetchresults()
    }
  },[query]);  
  return(
  <Pagetransition key={query}> 
 <div>
<div className="categoryproducts">

    {loading?<Slideproductloading key={query}/>: results.length>0?(<div className="container">
          <div className="topslide">
          <h2>Results For:{query}</h2>
        </div>
        <div className="products">
            {results.map((item, index)=>{
              return  <Product item={item} key={index}/>
            })}
        </div>
    </div>) :(<div className="container"><p>No Results Found</p></div> )}
   
   </div>

  </div></Pagetransition>
  )
}