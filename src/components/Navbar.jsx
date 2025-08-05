import React from 'react';

function Navbar({ cartCount, toggleModal }) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md p-4 flex justify-between items-center z-40">
      <h1 className="text-xl font-bold text-gray-800">🛍️ My Store</h1>
      <button
        onClick={toggleModal}
        className="relative bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;
