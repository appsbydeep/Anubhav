import Link from "next/link";
export function Mark() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
      <rect width="38" height="38" rx="11" fill="#245B43" />
      <path
        d="M9 17v4m5-9v14m5-18v22m5-17v12m5-9v6"
        stroke="#fafbf5"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Anubhav homepage">
      <Mark />
      Anubhav
    </Link>
  );
}
