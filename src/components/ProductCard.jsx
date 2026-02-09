import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <img 
        src={product.image || product.thumbnail || "https://via.placeholder.com/300?text=No+Image"} 
        alt={product.title || "Product"} 
        className="h-56 w-full object-cover mb-4 rounded" 
      />
      <h3 className="font-bold text-lg line-clamp-2">{product.title || "Product Name"}</h3>
      <p className="text-gray-600 font-medium">₹{product.price?.toFixed(2) || "0.00"}</p>
      <button
        onClick={() => {
          console.log("Adding product:", product); 
          addToCart(product);
        }}
        className="mt-3 w-full bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700 transition"
      >
        Add to Cart
      </button>
    </div>
  );
}