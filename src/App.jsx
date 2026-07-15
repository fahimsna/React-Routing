import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Product from "./components/pages/Product";
import Contact from "./components/pages/Contact";
import RootLayout from "./components/common/RootLayout";
import Login from "./components/pages/login";
import Error404 from "./components/pages/Error404";
import ProductDetails from "./components/pages/ProductDetails";
import ProductApi from "./components/pages/ProductApi";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/product-api" element={<ProductApi />} />

          <Route path="/product/:id" element={<ProductDetails />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
