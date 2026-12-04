"use client";

import dynamic from "next/dynamic";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="reviews-loading">Loading reviews...</p>,
});

export default function DeferredReviews() {
  return <Reviews />;
}
