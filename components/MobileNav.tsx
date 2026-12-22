"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Item = { href: string; label: string; hint?: string };

export function MobileNav({ items, appUrl }: { items: Item[]; appUrl: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // eslint-disable-next-line react-hooks/set-state-in-effect -- close the menu after a navigation
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="ml-auto xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
        className="flex h-10 items-center gap-2 rounded-[10px] border border-line px-4 text-[15px] font-semibold text-ink hover:bg-leaf"
      >
        {open ? "Close" : "Menu"}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
      </button>
      {open ? (
        <nav id="mobile-menu" aria-label="Main" className="fixed inset-x-0 bottom-0 top-[68px] overflow-y-auto bg-white px-5 pb-8">
          <ul className="divide-y divide-line border-b border-line">
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link href={item.href} aria-current={active ? "page" : undefined} className="block py-4">
                    <span className={`block text-[19px] font-semibold ${active ? "text-teal-darker" : "text-ink"}`}>{item.label}</span>
                    {item.hint ? <span className="mt-0.5 block text-[14px] text-muted">{item.hint}</span> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a href={appUrl} className="btn btn-ghost">Sign in</a>
            <Link href="/demo" className="btn btn-primary">Request a demo</Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
