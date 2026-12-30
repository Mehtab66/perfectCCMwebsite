import Link from "next/link";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="py-28">
      <div className="mx-auto max-w-xl px-5 text-center">
        <p className="text-7xl font-semibold text-teal-darker">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-ink">This page isn&apos;t here</h1>
        <p className="mt-4 text-lg text-body">The address may be mistyped, or the page has moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">Go to the home page</Link>
          <Link href="/ccm-guides" className="btn btn-ghost">CCM guides</Link>
        </div>
      </div>
    </section>
  );
}
