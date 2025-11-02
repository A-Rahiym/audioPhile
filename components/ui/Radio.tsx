// components/FormRadio.tsx
"use client";

interface FormRadioProps {
  label: string;
  value: string;
  name: string;
  checked: boolean;
  onChange: () => void;
}

export function Radio({
  label,
  value,
  name,
  checked,
  onChange
}: FormRadioProps) {
  return (
    <label
      className={`
        flex items-center gap-4 p-4 rounded-lg cursor-pointer border transition-all font-bold text-sm
        ${checked
          ? "border-orange-600 bg-orange-50 ring-1 ring-orange-600"
          : "border-gray-300 bg-white"
        }
        hover:border-orange-500 hover:ring-1 hover:ring-orange-500
      `}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="
          h-5 w-5 cursor-pointer
          accent-orange-600
        "
      />
      {label}
    </label>
  );
}
