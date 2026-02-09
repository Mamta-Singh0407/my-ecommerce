import { Link } from "react-router-dom";

export default function Home() {
  const categories = [
    {
      name: "Men",
      slug: "men", 
      image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Women",
      slug: "women",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Kids",
      slug: "kids",
      image: "/images/kids/kids-main.jpg",
    },
    {
      name: "Electronics",
      slug: "electronics",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Beauty",
      slug: "beauty",
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Shoes",
      slug: "shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-purple-100 to-indigo-100">
      <div className="text-center py-24">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to MyMart
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-10">
          Discover the latest trends in fashion & more
        </p>
        <Link
          to="/products/men"
          className="bg-indigo-600 text-white px-10 py-5 rounded-full text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
        >
          Shop Now
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/products/${c.slug}`}
            className="rounded-3xl overflow-hidden shadow-xl bg-white hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={c.image}
              alt={c.name}
              className="h-96 w-full object-cover object-top"
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/800?text=Image+Not+Found";
              }}
            />
            <h3 className="text-3xl font-bold p-6 text-center">{c.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}