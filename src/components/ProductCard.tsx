import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";

type ProductCardProps = {
  id: number;
  name: string;
  price: number;
};

const ProductCard = ({ id, name, price }: ProductCardProps) => {
  const addToCart = useCartStore(state => state.addToCart);

  // 🔹 ดึง quantity ของสินค้านี้จาก cart
  const quantity = useCartStore(
    state => state.items.find(item => item.id === id)?.quantity ?? 0
  );

  return (
    <div
      className="relative p-6 transition bg-white shadow  rounded-xl dark:bg-gray-800 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Badge แสดงจำนวน */}
      {quantity > 0 && (
        <span
          className="absolute px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full  top-3 right-3"
        >
          {quantity}
        </span>
      )}

      <Link to={`/product/${id}`}>
        <h2 className="mb-1 text-xl font-semibold transition hover:text-blue-500">
          {name}
        </h2>
      </Link>

      <p className="mb-4 opacity-80">
        ฿{price.toLocaleString()}
      </p>

      <button
        onClick={() => addToCart({ id, name, price })}
        className="w-full px-4 py-2 text-white transition bg-blue-500 rounded-lg  hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;