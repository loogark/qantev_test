import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Products } from "../pages/Products";
import { ProductForm } from "../pages/ProductForm";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductForm />} />
      </Routes>
    </BrowserRouter>
  );
}
