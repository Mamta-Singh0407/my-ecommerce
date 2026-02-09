import { useParams, Link } from "react-router-dom";
import { productsData } from "../data/productsData";

export default function Products() {
  const { category } = useParams();

  
  const cleanCategory = category?.toLowerCase().trim();

  console.log("Category from URL:", category);
  console.log("Cleaned category:", cleanCategory);
  console.log("Available keys in productsData:", Object.keys(productsData));

  const products = productsData[cleanCategory] || [];

  if (products.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          No products found for "{category}"
        </h2>
        <p className="text-gray-600 text-lg mb-8">
          Sorry, we don't have products in this category yet.
        </p>
        <Link
          to="/"
          className="bg-indigo-600 text-white px-10 py-4 rounded-xl text-lg font-medium hover:bg-indigo-700 transition shadow-lg"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10 capitalize">
        {cleanCategory} Collection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
        {products.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-64 object-cover p-4 bg-gray-50"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/400?text=Image+Not+Found";
              }}
            />
            <div className="p-5">
              <h3 className="font-semibold text-lg line-clamp-2 mb-2">{item.name}</h3>
              <p className="text-xl font-bold text-indigo-700">
                ${item.price.toFixed(2)}
              </p>
              <button className="mt-4 w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition font-medium">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}