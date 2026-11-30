import Library from "@/components/library";
import { libraryRecords } from "@/lib/server/store";
export const dynamic = "force-dynamic";
export const metadata = { title: "Knowledge Library" };
export default function Page() {
  return <Library saved={libraryRecords()} />;
}
