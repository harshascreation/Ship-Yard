"use client";

export default function Error({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <main className="container">
      <div className="status" role="alert">
        <p>Something went wrong loading this page.</p>
        <button className="button" onClick={() => reset()}>
          Try again
        </button>
      </div>
    </main>
  );
}