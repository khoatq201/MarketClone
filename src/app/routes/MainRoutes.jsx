import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import PageNotFound from "../layouts/PageNotFound";
import Detail from "../pages/Detail";
import Cart from "../pages/Cart";
import ProductList from "../pages/ProductList/ProductList";
import Chinhsach from "../layouts/Chinhsach";

export default function MainRoutes() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="/chinh-sach" element={<Chinhsach />} />
        <Route path="/productDetail/:id/:id2" element={<Detail />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/products/:categoryId/:categoryName"
          element={<ProductList />}
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
