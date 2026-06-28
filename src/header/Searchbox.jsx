import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Searchbox() {
  const [searchterm, setsearchterm] = useState("");
  const [suggetions, setsuggetions]=useState([])
  const location=useLocation()
  const navigate = useNavigate();
  const handlesubmit = (e) => {
    e.preventDefault();
    if (searchterm.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchterm.trim())}`);
    }
    setsuggetions([])
  };

  useEffect(()=>{
    const fetchsuggetions= async ()=>{
  if(!searchterm.trim()){
    setsuggetions([])
    return;
  }

      
   try{
    const res= await fetch(`https://dummyjson.com/products/search?q=${searchterm}`);
        const data= await res.json();
        setsuggetions(data.products.slice(0,5) || [])
   }catch(error){
    console.log("errrorrr", error)
    setsuggetions([])
   }
    }
    const debounce= setTimeout(() => {
        fetchsuggetions()
    }, 300);
    return ()=>{
        clearTimeout(debounce)
    }
  },[searchterm])
// ان لو اللوكيشن اتغير في حاله انه اتغير
useEffect(()=>{
setsuggetions([])
},[location])

  return (
    <div className="searchboxcontainer">
      <form className="searchbox" onSubmit={handlesubmit}>
        <input
          type="text"
          id="search"
          name="search"
          placeholder="Search For Products"
          value={searchterm}
          autoComplete="off"
          onChange={(e) => {
            setsearchterm(e.target.value);
          }}
        ></input>

        <button type="submit">
          <FaSearch />
        </button>
      </form>
      {suggetions.length>0 && (
        <ul className="suggetions">
               {suggetions.map((item)=>{
                return <Link to={`/products/${item.id}`} ><li key={item.id}><img src={item.images[0]} alt="" /> <span>{item.title}</span> </li> </Link>
               })}
        </ul>

      )}
    </div>


  );
}

export default Searchbox;
