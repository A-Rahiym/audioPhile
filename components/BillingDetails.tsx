// ============================================================================
// BILLING DETAILS COMPONENT
// ============================================================================
interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  zipCode: string;
  city: string;
  country: string;
  paymentMethod: 'e-money' | 'cash';
  eMoneyNumber: string;
  eMoneyPin: string;
}

export function BillingDetails({
  formData,
  onChange,
}: {
  formData: FormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="mb-12 text-black">
      <h2 className="text-orange-600 text-sm font-bold mb-6 tracking-wider">
        BILLING DETAILS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Alexei Ward"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-600"
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChange}
            placeholder="alexei@mail.com"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-600"
          />
        </div>
        <div>
          <label className="block text-sm font-bold mb-2">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={onChange}
            placeholder="+1202-555-0136"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-600"
          />
        </div>
      </div>
    </div>
  );
}
