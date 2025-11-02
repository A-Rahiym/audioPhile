import Link from "next/link";
import React from "react";

interface ButtonProps {
  href?: string; // ✅ make href optional
  Click?: () => void; // ✅ support onClick
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit" | "reset"; // ✅ useful for forms
}

export function Button({
  href,
  Click,
  className = "",
  children,
  type = "button",
}: ButtonProps) {
  const baseClasses = `inline-block px-6 py-2  ${className}`;

  // ✅ If href exists, render Link
  if (href) {
    return (
      <Link href={href} className={baseClasses}>
        {children}
      </Link>
    );
  }

  // ✅ Otherwise render <button>
  return (
    <button onClick={() => Click} className={baseClasses} type={type}>
      {children}
    </button>
  );
}
