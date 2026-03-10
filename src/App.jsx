import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Toast from "./ui/Toast";

import Home from "./screens/Home";
import Products from "./screens/Products";
import Contact from "./screens/Contact";
import Cart from "./screens/Cart";

export default function App() {
  // Carrito sea global
  const [cart, setCart] = useState([]);

  // Estado para la notificacion
  const [notification, setNotification] = useState("");

  // Funcion para mostrar la notificacion
  const showToast = (text) => {
    setNotification(text);
    setTimeout(() => setNotification(""), 2000); // Dura 2seg
  }

  // Funcion para agregar productos al carrito
    const handleAddToCart = (product) => {
      setCart([...cart, product]);
      showToast("Producto agregado al carrito 😊");
    }

  return (
    <BrowserRouter>
      <MainLayout cartCount={cart.length}>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Le enviamos la funcion onAddToCart a Products */}
          <Route path="/products" element={<Products onAddToCart={handleAddToCart} />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/cart" element={<Cart  />} />

        </Routes>

        {/* Notificacion visible solo cuando toast tiene texto*/}
        {notification && <Toast message={notification} />}
      </MainLayout>
    </BrowserRouter>
  );
}

// Browser -> Permite navegar sin recargar la pagina
// Routes -> Contenedor de las rutas
// MainLayout -> Envuelve cada pantalla
// Cada vez que se agrega un producto setCart([...cart, product]); -> Agregar un nuevo elemento al arreglo