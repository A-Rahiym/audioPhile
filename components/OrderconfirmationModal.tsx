import { useCart } from "@/context/cartContext";
import Image from "next/image";
interface OrderConfirmationModalProps {
  isOpen: boolean;
//   orderNumber: string;
  grandTotal: number;
  onClose: () => void;
}

export default function OrderConfirmationModal({
  isOpen,
//   orderNumber,
  grandTotal,
  onClose,
}: OrderConfirmationModalProps) {
  const { cart } = useCart();

  if (!isOpen) return null;

  // Get first item to display
  const firstItem = cart[0];
  const remainingItems = cart.length - 1;

  const handleBackToHome = () => {
    onClose();
    window.location.href = "/";
  };

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        {/* Modal */}
        <div className="bg-white rounded-lg max-w-md w-full p-8 md:p-12 animate-scale-in">
          {/* Success Icon */}
          <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mb-6">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          {/* Thank You Message */}
          <h1 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
            THANK YOU
            <br />
            FOR YOUR ORDER
          </h1>
          <p className="text-gray-500 mb-8">
            You will receive an email confirmation shortly.
          </p>

          {/* Order Summary Box */}
          <div className="grid grid-cols-1 md:grid-cols-2 rounded-lg overflow-hidden mb-8">
            {/* Left Side - Items */}
            <div className="bg-gray-100 p-6">
              {firstItem && (
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-white rounded shrink-0 relative overflow-hidden">
                    <Image
                      src={firstItem.image}
                      alt={firstItem.name}
                      fill
                      className="object-cover rounded"
                      sizes="48px"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-sm">{firstItem.name}</h3>
                    <p className="text-gray-500 text-sm">
                      $ {firstItem.price.toLocaleString()}
                    </p>
                  </div>
                  <span className="text-gray-500 font-bold text-sm">
                    x{firstItem.quantity}
                  </span>
                </div>
              )}

              {remainingItems > 0 && (
                <div className="pt-4 border-t border-gray-300">
                  <p className="text-gray-500 text-xs text-center">
                    and {remainingItems} other item
                    {remainingItems > 1 ? "s" : ""}
                  </p>
                </div>
              )}
            </div>

            {/* Right Side - Grand Total */}
            <div className="bg-black p-6 flex flex-col justify-end">
              <p className="text-gray-400 text-sm mb-2 uppercase">
                Grand Total
              </p>
              <p className="text-white text-lg font-bold">
                $ {grandTotal.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Back to Home Button */}
          <button
            onClick={handleBackToHome}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 uppercase tracking-wider transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
