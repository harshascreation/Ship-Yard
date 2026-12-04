
"use client";

export default function Reviews() {
  return (
    <section className="reviews-section">
      <h2 className="section-title">Customer reviews</h2>
      <div className="reviews-grid">
        <article className="review-card">
          <span className="review-rating" aria-label="5 out of 5 stars">
            ★★★★★
          </span>
          <h3>Great everyday product</h3>
          <p>
            A useful and well-designed product. It works well for everyday use.
          </p>
          <p className="review-author">— ShipYard customer</p>
        </article>

        <article className="review-card">
          <span className="review-rating" aria-label="4 out of 5 stars">
            ★★★★☆
          </span>
          <h3>Good quality and design</h3>
          <p>
            The design is simple, comfortable, and easy to use.
          </p>
          <p className="review-author">— ShipYard customer</p>
        </article>
      </div>
    </section>
  );
}
