import { notFound, redirect } from "next/navigation";
import Capture from "@/components/capture";
import LiveCapture from "@/components/live-capture";
import { readSessionId } from "@/lib/server/session";
import { readInterview } from "@/lib/server/store";
import { aiStatus } from "@/lib/server/gemini";
export const dynamic = "force-dynamic";
export const metadata = { title: "Voice interview" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; id?: string }>;
}) {
  const { mode, id } = await searchParams;
  if (id) {
    const i = readInterview(id, await readSessionId());
    if (!i) notFound();
    if (i.stage === "saved") redirect("/library/" + id);
    if (i.stage === "review") redirect("/review?id=" + id);
    return <LiveCapture key={id} initial={i} />;
  }
  return (
    <Capture
      key={mode || "setup"}
      sampleStart={mode === "sample"}
      unavailable={aiStatus()}
    />
  );
}
