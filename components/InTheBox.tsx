export function InTheBox({ items }: { items: Array<{ quantity: string; name: string }> }) {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">IN THE BOX</h2>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="text-orange-600 font-bold mr-6 min-w-[3rem]">
              {item.quantity}
            </span>
            <span className="text-gray-600">{item.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
