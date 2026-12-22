import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 bg-navy pt-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-8 py-28 sm:py-36 text-center">
        <p className="section-kicker justify-center">Page Not Found</p>
        <h1 className="mt-6 font-display text-6xl sm:text-7xl text-[#28251F]">404</h1>
        <p className="mt-6 text-base leading-8 text-[#59554D] max-w-md mx-auto">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-gold">Go Home</Link>
          <Link href="/contact" className="btn-outline">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}
