import { useLocation } from "react-router-dom";

export default function Search() {
  const query = new URLSearchParams(useLocation().search).get("q") || "";

  return (
    <div className="min-h-screen py-12 px-4">
      <h1 className="text-3xl font-bold mb-8">
        Search Results for: "{query}"
      </h1>
      <p className="text-gray-600">
        Showing results for <strong>{query}</strong>...
      </p>
      {/*  products filter  */}
      <p className="mt-8 text-lg">
        (Search functionality ab active hai — abhi placeholder hai, baad mein products add kar sakti ho)
      </p>
    </div>
  );
}

