import React from "react";
import { Link } from "react-router-dom";
import "../styles/header.css"
const HeaderComp = () => {
  return (
    <div className="header">

      <h2>Panto</h2>

      <div className="navbar">
        <Link to={"/"}>
          <h4>Furniture</h4>
        </Link>
       
        
        <Link to={"/about-us"}>
          <h4>AboutUs</h4>
        </Link>

         <Link to={"/products"}>
          <h4>Products</h4>
        </Link>

        <Link to={"/contact"}>
          <h4>Contacts</h4>
        </Link>
        <Link to={"/login"}>
          <h4>Login</h4>
        </Link>
        <Link to={"/register"}>
          <h4>Register</h4>
        </Link>
      </div>

    </div>
  );
};

export default HeaderComp;
