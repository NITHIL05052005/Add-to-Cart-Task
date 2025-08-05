import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import CartModal from './components/CartModal'; // ⬅️ Import CartModal

function App() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const toggleModal = () => setShowModal(!showModal);

  return (
    <>
      <Navbar cartCount={cart.length} toggleModal={toggleModal} />
      <ProductList cart={cart} setCart={setCart} />
      <CartModal
        showModal={showModal}
        toggleModal={toggleModal}
        cart={cart}
        setCart={setCart}
      />
    </>
  );
}

export default App;
