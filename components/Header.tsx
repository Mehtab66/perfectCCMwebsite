import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-xl backdrop-saturate-150">
      <div className="wrap flex h-[68px] items-center gap-6">
        <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
          <Image src="/brand/logo.svg" alt={site.name} width={150} height={35} priority unoptimized />
        </Link>
        <NavLinks items={nav.map((item) => ({ href: item.href, label: item.label }))} />
        <div className="ml-auto hidden items-center gap-5 xl:flex">
          <a href={site.appUrl} className="text-[14.5px] font-semibold text-body hover:text-ink">Sign in</a>
          <Link href="/demo" className="btn btn-primary btn-sm">Request a demo</Link>
        </div>
        <MobileNav items={nav.map((item) => ({ href: item.href, label: item.label, hint: item.hint }))} appUrl={site.appUrl} />
      </div>
    </header>
  );
}
