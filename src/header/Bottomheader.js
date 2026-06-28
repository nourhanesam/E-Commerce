import React, { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { MdArrowDropDown } from "react-icons/md";
import { Link, useLocation } from "react-router-dom";
import { PiSignInBold } from "react-icons/pi";
import { FaUserPlus } from "react-icons/fa";
const navlinks = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "About",
    link: "/sbout",
  },
  {
    title: "Accessories",
    link: "/accessories",
  },
  {
    title: "Blog",
    link: "/blog",
  },
  {
    title: "Contact",
    link: "/contact",
  },
];
function Bottomheader() {
    const [iscategory, setiscategory]=useState(false)
    const location=useLocation();
  const [categories, setcategories] = useState([]);
  useEffect(()=>{
    setiscategory(false)
  },[location])
  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setcategories(data));
  }, []);
  // console.log(categories);
  return (
    <div className="bottomheader">
      <div className="container">
        <nav className="nav">
          <div className="category-nav">
            <div onClick={()=>{
                setiscategory(!iscategory)
            }} className="category-btn">
              <IoMdMenu />
              <p>Browes Category</p>
              <MdArrowDropDown />
            </div>
            <div className={`category-list ${iscategory===true?"active":"" }`}>
              {categories.map((category) => {
                return <Link key={category.slug} to={`category/${category.slug}`}>{category.name}</Link>;
              })}
            </div>
          </div>
          <div className="nav-links">
            {navlinks.map((link) => {
              return <li key={link.link} className={location.pathname=== link.link ? "active" : ""}> <Link to={link.link}>{link.title}</Link></li>;
            })}
          </div>
        </nav>
        <div className="sign-regs-icon">
        
          <Link to="/">

            <PiSignInBold />
          </Link>
          <Link to="/">
 
            <FaUserPlus />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Bottomheader;
