import Image from "next/image";
export function OrderSummary({
  cart,
  totalPrice,
  shipping,
  vat,
  grandTotal,
  onSubmit,
}: {
  cart: Array<{ id: string; name: string; price: number; quantity: number; image: string }>;
  totalPrice: number;
  shipping: number;
  vat: number;
  grandTotal: number;
  onSubmit: () => void;
}) {
  return (
    <div className="bg-white rounded-lg p-8 sticky top-8">
      <h2 className="text-lg font-bold mb-6 tracking-wider">SUMMARY</h2>

{/* Cart Items */}
<div className="space-y-6 mb-6">
  {cart.map((item) => (
    <div key={item.id} className="flex items-center gap-4">
      <div className="relative w-16 h-16 bg-gray-100 rounded overflow-hidden shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-contain p-2"
          sizes="64px"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-bold text-sm">{item.name}</h3>
        <p className="text-gray-500 text-sm">$ {item.price.toLocaleString()}</p>
      </div>

      <span className="text-gray-500 font-bold">x{item.quantity}</span>
    </div>
  ))}
</div>
      {/* Price Breakdown */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-sm">Total</span>
          <span className="font-bold">$ {totalPrice.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-sm">Shipping</span>
          <span className="font-bold">$ {shipping}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500 uppercase text-sm">VAT (Included)</span>
          <span className="font-bold">$ {vat.toLocaleString()}</span>
        </div>
      </div>

      {/* Grand Total */}
      <div className="flex justify-between mb-6">
        <span className="text-gray-500 uppercase text-sm">Grand Total</span>
        <span className="font-bold text-orange-600 text-lg">
          $ {grandTotal.toLocaleString()}
        </span>
      </div>

      {/* Continue & Pay Button */}
      <button
        onClick={onSubmit}
        className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 uppercase tracking-wider transition-colors rounded-lg"
      >
        Continue & Pay
      </button>
    </div>
  );
}