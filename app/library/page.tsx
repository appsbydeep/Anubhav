import Library from "@/components/library";
import { readSessionId } from "@/lib/server/session";
import { libraryRecords } from "@/lib/server/store";
export const dynamic = "force-dynamic";
export const metadata = { title: "Knowledge Library" };
export default async function Page() {
  const sessionId = await readSessionId();
  return <Library saved={libraryRecords(sessionId)} />;
}
