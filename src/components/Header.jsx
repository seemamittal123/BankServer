import React from "react";
import "../style/header.css";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
const Header = () => {
  const { name } = useSelector((state) => state.name);
  return (
    <div className="container">
      <div className="header">
        <div className="left-section">
          <h1>{name}</h1>
        </div>
        <ul className="right-section">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/dashboard">DashBoard</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
