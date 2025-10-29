// rout.jsx: basic router setup for the app
import React from "react";
import { Routes, Route, NavLink , Link , BrowserRouter } from "react-router-dom";
import Home from "../pages/home.jsx";
import About from "../pages/about.jsx";
import Coding from "../pages/coding.jsx";

function Rout() {
  return (
    <>
      <nav className="navbar">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
        <NavLink to="/coding" className="nav-link">Coding</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/coding" element={<Coding />} />
      </Routes>
    </>
  );
}

export default Rout;
