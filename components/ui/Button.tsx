import Link from "next/link";

export function Button({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-block px-6 py-2 rounded ${className}`}
    >
      {children}
    </Link>
  );
}