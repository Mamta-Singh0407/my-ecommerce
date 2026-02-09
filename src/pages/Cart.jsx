import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  console.log("Cart items:", cart); 

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Your Cart is Empty
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          Add some items to get started!
        </p>
        <Link
          to="/"
          className="bg-indigo-600 text-white px-10 py-4 rounded-xl text-lg font-medium hover:bg-indigo-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Your Cart</h1>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b py-4 last:border-b-0">
            <div className="flex items-center gap-4">
              <img
                src={item.image || "https://via.placeholder.com/80"}
                alt={item.title || item.name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h3 className="font-medium">{item.title || item.name}</h3>
                <p className="text-indigo-600 font-bold">₹{item.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                  className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                >
                  -
                </button>
                <span className="w-10 text-center">{item.quantity || 1}</span>
                <button
                  onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                  className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:text-red-800"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex justify-between text-xl font-bold">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <Link
          to="/checkout"
          className="mt-6 block w-full bg-indigo-600 text-white text-center py-4 rounded-xl text-lg font-medium hover:bg-indigo-700 transition"
        >
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}