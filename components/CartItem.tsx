function CartItem({
  item,
  onUpdateQuantity,
}: {
  item: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  };
  onUpdateQuantity: (id: string, quantity: number) => void;
}) {
  const decrease = () => {
    if (item.quantity > 1) {
      onUpdateQuantity(item.id, item.quantity - 1);
    }
  };

  const increase = () => {
    onUpdateQuantity(item.id, item.quantity + 1);
  };

  return (
    <div className="flex items-center gap-4 text-black ">
      {/* Product Image */}
      <div className="w-16 h-16 bg-gray-100 rounded flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1">
        <h3 className="font-bold text-sm">{item.name}</h3>
        <p className="text-gray-500 text-sm">$ {item.price.toLocaleString()}</p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center bg-gray-100 px-3 py-2">
        <button
          onClick={decrease}
          className="text-gray-500 hover:text-orange-600 px-2 py-1 text-sm font-bold"
        >
          -
        </button>
        <span className="px-3 font-bold text-sm">{item.quantity}</span>
        <button
          onClick={increase}
          className="text-gray-500 hover:text-orange-600 px-2 py-1 text-sm font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}
export default CartItem;