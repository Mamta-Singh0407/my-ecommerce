import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    paymentMethod: "cod",
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = total > 50 ? 0 : 5;
  const grandTotal = total + shipping;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Order Placed Successfully! Thank you for shopping with MyMart.");
    clearCart();
    navigate("/thank-you");
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-medium">Your cart is empty</h2>
        <button
          onClick={() => navigate("/")}
          className="mt-6 bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold mb-10">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Order Summary */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Order Summary</h2>
          <div className="bg-white rounded-xl shadow-md p-6">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between py-4 border-b last:border-0 items-center">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <div className="flex gap-2 mt-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 bg-gray-200 rounded"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-sm mt-1">
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="mt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-3">
                <span>Grand Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping & Payment */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Shipping & Payment</h2>
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md p-6 space-y-5">
            <input type="text" name="fullName" placeholder="Full Name" required className="w-full border rounded-lg px-4 py-2" value={formData.fullName} onChange={handleChange} />
            <input type="tel" name="phone" placeholder="Phone Number" required className="w-full border rounded-lg px-4 py-2" value={formData.phone} onChange={handleChange} />
            <input type="text" name="address" placeholder="Address" required className="w-full border rounded-lg px-4 py-2" value={formData.address} onChange={handleChange} />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" name="city" placeholder="City" required className="w-full border rounded-lg px-4 py-2" value={formData.city} onChange={handleChange} />
              <input type="text" name="pincode" placeholder="Pincode" required className="w-full border rounded-lg px-4 py-2" value={formData.pincode} onChange={handleChange} />
            </div>

            <div>
              <p className="mb-2 font-medium">Payment Method</p>
              <div className="flex flex-col gap-2">
                {["cod", "upi", "card"].map((method) => (
                  <label key={method} className="flex items-center gap-2">
                    <input type="radio" name="paymentMethod" value={method} checked={formData.paymentMethod === method} onChange={handleChange} />
                    {method === "cod" ? "Cash on Delivery" : method === "upi" ? "UPI" : "Credit/Debit Card"}
                  </label>
                ))}
              </div>
            </div>

            <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl text-lg font-semibold hover:brightness-110 transition-all">
              Place Order • ₹{grandTotal.toFixed(2)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
