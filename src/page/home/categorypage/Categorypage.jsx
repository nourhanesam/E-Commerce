import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Product from '../../../component/Slideproduct/product'
import "./categorypage.css"
import Slideproductloading from '../../../component/Slideproduct/slideproductloading'
import Pagetransition from '../../../component/Pagetransition'
function Categorypage() {
    const {category}=useParams()
    const [categoryproduct, setcategoryproduct]=useState([])
    const [loading ,setloading]=useState(true)
    useEffect(()=>{
   fetch(`https://dummyjson.com/products/category/${category}`)
   .then(res=>res.json())
   .then(data=>setcategoryproduct(data))
   .catch((error)=>console.log("errrrorr",error))
   .finally(()=>setloading(false))
    },[category])
    console.log(categoryproduct);
    
  return (
<Pagetransition> 
   <div className="categoryproducts">

    {loading?<Slideproductloading key={category}/>:( <div className="container">
          <div className="topslide">
          <h2>{category} :{categoryproduct.limit}</h2>
          <p>Add bestselling products to weekly line up</p>
        </div>
        <div className="products">
            {categoryproduct.
products.map((item, index)=>{
              return  <Product item={item} key={index}/>
            })}
        </div>
    </div>)}
   
   </div></Pagetransition>
  )
}

export default Categorypage
