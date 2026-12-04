import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DeferredReviews from "../../components/DeferredReviews";
import {
  getProduct,
  getProductImagePath,
  products,
} from "../../data/products";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>

      <article className="detail">
        <div className="detail-art" style={{ background: product.accent }}>
          <Image
            src={getProductImagePath(product.image)}
            alt={product.name}
            width={760}
            height={570}
            className="detail-img"
            sizes="(max-width: 760px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="detail-body">
          <span className="card-category">
            {product.category}
          </span>

          <h1 className="detail-name">{product.name}</h1>

          <p className="detail-tagline">{product.tagline}</p>

          <span className="detail-price">
            ${product.price}
          </span>

          <p className="detail-desc">
            {product.description}
          </p>
          <h2 className="detail-specs-title">Specs</h2>

          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>
      <DeferredReviews />
    </main>
  );
}
