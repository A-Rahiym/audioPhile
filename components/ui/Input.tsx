// components/FormInput.tsx
"use client";
import React from "react";

interface FormInputProps {
  label: string;
  name: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  type?: string;
}

export function Input({
  label,
  name,
  placeholder,
  value,
  onChange,
  error,
  type = "text"
}: FormInputProps) {
  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label + error text */}
      <div className="flex justify-between text-xs font-bold">
        <label htmlFor={name} className="text-black">
          {label}
        </label>
        {error && <span className="text-red-500">{error}</span>}
      </div>

      {/* Input Box */}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`
          w-full px-4 py-3 rounded-lg outline-none
          border
          ${error 
            ? "border-red-500 text-red-600"
            : "border-gray-300 text-black"
          }
          focus:ring-1
          ${error 
            ? "focus:ring-red-500 focus:border-red-500"
            : "focus:ring-orange-600 focus:border-orange-600"
          }
          placeholder-gray-400
          transition-all
        `}
      />
    </div>
  );
}
