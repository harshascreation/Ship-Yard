
import Image from "next/image";
import Link from "next/link";
import { getProductImagePath, type Product } from "../data/products";

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="card"
    >
      <div className="card-art">
        <Image
          src={getProductImagePath(product.image)}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
        />
      </div>

      <div className="card-body">
        <span className="card-category">
          {product.category}
        </span>

        <h2 className="card-name">
          {product.name}
        </h2>

        <p className="card-tagline">
          {product.tagline}
        </p>

        <span className="card-price">
          ${product.price}
        </span>
      </div>
    </Link>
  );
}
