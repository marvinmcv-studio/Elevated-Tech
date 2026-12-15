import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1 className="display h1 mt-6">
          This page doesn&apos;t exist. <em>The work does.</em>
        </h1>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/work/" className="btn btn-solid">
            See the work →
          </Link>
          <Link href="/" className="btn btn-ghost">
            Home
          </Link>
        </div>
      </div>
    </section>
  );
}
