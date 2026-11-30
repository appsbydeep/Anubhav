import Link from "next/link";
export default function Missing() {
  return (
    <div className="inner-wrap empty">
      <div className="eyebrow">Page unavailable</div>
      <h1>We couldn’t find that page.</h1>
      <Link href="/library" className="btn primary">
        Open Knowledge Library
      </Link>
    </div>
  );
}
