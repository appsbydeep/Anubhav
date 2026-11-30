"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="inner-wrap empty" role="alert">
      <h1>This page couldn’t load.</h1>
      <p>Check your connection and try again.</p>
      <button className="btn primary" onClick={reset}>
        Try again
      </button>
    </div>
  );
}
