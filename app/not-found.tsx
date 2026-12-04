
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <section className="status">
        <h1>Product not found</h1>
        <p>Sorry, the product you are looking for does not exist.</p>
        <Link href="/" className="button">
          Back to ShipYard
        </Link>
      </section>
    </main>
  );
}
