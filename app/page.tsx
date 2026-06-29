import Link from "next/link";

export default function Home() {
  return (
    <main>
      <nav className="navbar">
        <div>Profile Portal</div>
        <div>
          <Link href="/profiles">Profiles</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </nav>
      <div className="container">
        <section className="card">
          <h1>Profile Portal</h1>
          <p>Browse user profiles and send contact messages in a React + Node + MongoDB portfolio app.</p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <Link href="/profiles" className="button">Browse Profiles</Link>
            <Link href="/contact" className="button secondary">Contact Support</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
