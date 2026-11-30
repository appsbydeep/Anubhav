import { BookOpen } from "lucide-react";
export default function Loading() {
  return (
    <div className="inner-wrap empty" role="status">
      <BookOpen />
      <p>Opening Anubhav…</p>
    </div>
  );
}
