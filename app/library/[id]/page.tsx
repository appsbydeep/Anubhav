import { notFound } from "next/navigation";
import Detail from "@/components/detail";
import { samples } from "@/lib/knowledge";
import { aiStatus } from "@/lib/server/gemini";
import { readSessionId } from "@/lib/server/session";
import { readInterview } from "@/lib/server/store";
export const dynamic = "force-dynamic";
type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
};
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const title = id.startsWith("live-")
    ? readInterview(id, await readSessionId())?.record.title
    : samples.find((s) => s.id === id)?.title;
  return {
    title: title ?? "Knowledge record",
  };
}
export default async function Page({ params, searchParams }: Props) {
  const { id } = await params;
  const unavailable = aiStatus();
  const liveAvailable = !unavailable;
  if (id.startsWith("live-")) {
    const i = readInterview(id, await readSessionId());
    if (i?.stage !== "saved") notFound();
    return (
      <Detail
        id={id}
        persistent={i.record}
        saved={(await searchParams).saved === "1"}
        liveAvailable={liveAvailable}
        unavailable={unavailable}
      />
    );
  }
  if (!samples.some((s) => s.id === id) && !id.startsWith("local-")) notFound();
  return (
    <Detail
      id={id}
      saved={(await searchParams).saved === "1"}
      liveAvailable={liveAvailable}
      unavailable={unavailable}
    />
  );
}
