import Link from "next/link";

/** Sticky "Book a call" on small screens. Leaves room on the right for the AI receptionist button. */
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 px-3 py-2.5 pr-20 backdrop-blur-md lg:hidden" data-bookbar>
      <Link href="/book/" className="btn btn-solid w-full" data-track="nav-book" data-where="sticky">
        Book a free 20-min call →
      </Link>
    </div>
  );
}
