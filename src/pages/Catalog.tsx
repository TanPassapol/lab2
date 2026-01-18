import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

const Catalog = () => {
    const [ search, setSearch ] = useState("");

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Product Catalog</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-3 mb-6 border border-gray-300 rounded-lg  focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800"
      />

      {/* Product Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {filteredProducts.length === 0 && (
          <p className="opacity-70">No products found.</p>
        )}

        {filteredProducts.map(product => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="block p-6 transition bg-white shadow  rounded-xl dark:bg-gray-800 hover:shadow-lg hover:-translate-y-1"
          >
            <h2 className="text-xl font-semibold">{product.name}</h2>
            <p className="opacity-80">฿{product.price.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Catalog;