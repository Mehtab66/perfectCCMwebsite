"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Desktop navigation. The current section is marked with a teal rule and aria-current.
export function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="ml-6 hidden items-center gap-1 xl:flex">
      {items.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-[9px] px-3.5 py-2 text-[14.5px] font-medium transition-colors ${
              active ? "bg-teal-100 font-semibold text-teal-darker" : "text-body hover:bg-leaf hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
