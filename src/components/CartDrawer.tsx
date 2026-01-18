import { useCartStore } from "../store/useCartStore";

type Props = {
  open: boolean;
  onClose: () => void;
};

const CartDrawer = ({ open, onClose }: Props) => {
  const {
    items,
    subtotal,
    tax,
    shipping,
    total,
    removeFromCart,
    clearCart,
  } = useCartStore();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40"
        />
      )}

      {/* Drawer */}
      <div
        className={`
          fixed top-0 right-0 z-50
          h-full w-80
          bg-white dark:bg-gray-900
          shadow-lg
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex flex-col h-full p-6">
          <h2 className="mb-4 text-2xl font-bold">Cart</h2>

          <div className="flex-1 space-y-4 overflow-y-auto">
            {items.length === 0 && (
              <p className="opacity-70">Cart is empty</p>
            )}

            {items.map(item => (
              <div
                key={item.id}
                className="flex items-center justify-between"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm opacity-80">
                    {item.quantity} × ฿{item.price}
                  </p>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="pt-4 space-y-2 text-sm border-t">
            <p>Subtotal: ฿{subtotal.toFixed(2)}</p>
            <p>Tax (7%): ฿{tax.toFixed(2)}</p>
            <p>Shipping: ฿{shipping.toFixed(2)}</p>
            <p className="text-lg font-bold">
              Total: ฿{total.toFixed(2)}
            </p>
          </div>

          <button
            onClick={clearCart}
            className="px-4 py-2 mt-4 text-white transition bg-red-500 rounded-lg  hover:bg-red-600"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;