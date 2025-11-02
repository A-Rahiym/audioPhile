export function QuantitySelector({
  quantity,
  setQuantity,
}: {
  quantity: number;
  setQuantity: (q: number) => void;
}) {
  const decrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const increase = () => setQuantity(quantity + 1);

  return (
    <div className="flex items-center bg-gray-100 px-4 py-2">
      <button
        onClick={decrease}
        className="text-gray-500 hover:text-orange-600 px-3 py-2 font-bold"
      >
        -
      </button>
      <span className="px-4 font-bold text-black">{quantity}</span>
      <button
        onClick={increase}
        className="text-gray-500 hover:text-orange-600 px-3 py-2 font-bold"
      >
        +
      </button>
    </div>
  );
} 
