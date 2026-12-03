import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Uhool — Em breve",
};

export default function ComingSoonPage() {
  return (
    <div className="coming-soon">
      <main className="coming-soon__content">
        <img
          className="coming-soon__logo"
          src="/images/logo.svg"
          alt="Uhool"
          width={344}
          height={136}
        />
        <p className="coming-soon__text">Em breve...</p>
      </main>

      <Link
        className="coming-soon__secret"
        href="/start"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
}
