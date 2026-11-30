import { maxAudioBytes } from "./live";

export async function submit(
  action: string,
  fields: Record<string, string>,
  audioUrl?: string,
) {
  const form = new FormData();
  form.set("action", action);
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  if (audioUrl) {
    const blob = await (await fetch(audioUrl)).blob();
    if (blob.size > maxAudioBytes)
      throw new Error(
        "This clip exceeds 8 MiB. Please record a shorter answer.",
      );
    form.set("audio", blob, "recording");
    form.set("consent", "yes");
  }
  let response: Response;
  try {
    response = await fetch("/api/interviews", {
      method: "POST",
      body: form,
      cache: "no-store",
    });
  } catch {
    throw new Error(
      "Network connection lost. Your clip is available here. Reconnect and retry.",
    );
  }
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || "The request failed. Please retry.");
  }
  return response;
}
export const errorText = (error: unknown) =>
  error instanceof Error ? error.message : "Unable to finish. Please retry.";
