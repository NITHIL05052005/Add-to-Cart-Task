import React from 'react';

const ProductCard = ({ product, cart, setCart }) => {
  const handleAddToCart = () => {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      alert("Item already added to the cart");
    } else {
      setCart([...cart, product]);
    }
  };

  return (
    <div className="border p-4 rounded-lg shadow flex flex-col">
      <img src={product.image} alt={product.title} className="h-40 object-contain mb-4" />
      <h2 className="text-md font-semibold mb-2">{product.title}</h2>
      <p className="text-green-600 font-bold mb-2">${product.price}</p>
      <button
        onClick={handleAddToCart}
        className="bg-blue-500 text-white py-1 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
