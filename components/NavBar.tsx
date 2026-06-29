"use client";
import Link from "next/link";

export function NavBar() {
  return (
    <nav className="navbar">
      <div>Profile Portal</div>
      <div>
        <Link href="/">Home</Link>
        <Link href="/profiles">Profiles</Link>
        <Link href="/contact">Contact</Link>
      </div>
    </nav>
  );
}
