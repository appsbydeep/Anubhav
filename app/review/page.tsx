import { notFound, redirect } from "next/navigation";
import Review from "@/components/review";
import { readInterview } from "@/lib/server/store";
export const metadata = { title: "Knowledge review" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  if (!id) return <Review />;
  const i = readInterview(id);
  if (!i) notFound();
  if (i.stage === "capture") redirect("/capture?id=" + id);
  if (i.stage === "saved") redirect("/library/" + id);
  return <Review key={id} initial={i} />;
}
