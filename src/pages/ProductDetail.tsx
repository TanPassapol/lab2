import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="mt-24 text-center">
        <h1 className="mb-4 text-3xl font-bold text-red-500">
          Product Not Found
        </h1>
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 text-white transition bg-blue-500 rounded hover:bg-blue-600"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="mb-4 text-3xl font-bold">
        {product.name}
      </h1>
      <p className="mb-6 text-xl">
        Price: ฿{product.price.toLocaleString()}
      </p>

      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 text-white transition bg-gray-700 rounded-lg  hover:bg-gray-800"
      >
        ← Back
      </button>
    </div>
  );
};

export default ProductDetail;