import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap py-24 lg:py-36">
      <h1 className="title-xl max-w-[12ch]">We can’t find that page</h1>
      <p className="lede mt-6 max-w-md">The link may be an old one. The coffee is still here.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/our-coffee" className="btn btn-dark">
          See the coffee
        </Link>
        <Link href="/" className="btn btn-line">
          Home
        </Link>
      </div>
    </main>
  );
}
