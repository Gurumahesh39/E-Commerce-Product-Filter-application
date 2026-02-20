import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Products from "./Components/Products";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar search={search} setSearch={setSearch} cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/products"
          element={<Products search={search} cart={cart} setCart={setCart} />}
        />
      </Routes>
    </>
  );
}

export default App;
