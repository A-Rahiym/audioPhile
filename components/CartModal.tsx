import CartItem from "./CartItem";
import {  useCart } from "@/context/cartContext";


export function CartModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const {  cart, clearCart, totalPrice , updateQuantity,  } = useCart();

  // Close modal when clicking outside
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={handleBackdropClick}
      />

      {/* Cart Modal */}
      <div
        className={`fixed top-24 right-4 md:right-8 w-[90%] max-w-sm bg-white rounded-lg shadow-2xl z-50 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold tracking-wider">
              CART ({cart.length})
            </h2>
            <button
              onClick={clearCart}
              className="text-gray-500 hover:text-orange-600 underline text-sm"
            >
              Remove all
            </button>
          </div>

          {/* Cart Items */}
          {cart.length === 0 ? (
            <div className="py-8 text-center text-gray-500">
              Your cart is empty
            </div>
          ) : (
            <div className="space-y-6 max-h-[400px] overflow-y-auto">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                />
              ))}
            </div>
          )}

          {/* Total */}
          {cart.length > 0 && (
            <>
              <div className="flex items-center justify-between mt-6 pt-6 border-t">
                <span className="text-gray-500 uppercase text-sm">Total</span>
                <span className="text-lg font-bold text-black">
                  ${totalPrice.toLocaleString()} 
                </span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  // Handle checkout
                  window.location.href = '/checkout';
                }}
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 mt-6 uppercase tracking-wider transition-colors"
              >
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    </>
  );
}
