"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import type { Knowledge, Language } from "@/lib/knowledge";

export type QATurn = {
  id: string;
  question: string;
  answer: string;
  source?: string;
  quote?: string;
  language: Language;
  mode: "live" | "demo";
  audioUrl?: string;
};
type Session = {
  draft: Knowledge | null;
  setDraft: (record: Knowledge) => void;
  records: Knowledge[];
  save: (record: Knowledge) => void;
  keepAudio: (blob: Blob) => string;
  conversations: Record<string, QATurn[]>;
  appendQA: (recordId: string, turn: QATurn) => void;
  clearQA: (recordId: string) => void;
  voiceConsented: boolean;
  setVoiceConsented: (value: boolean) => void;
};
const Context = createContext<Session | null>(null);
export function SessionProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<Knowledge | null>(null);
  const [records, setRecords] = useState<Knowledge[]>([]);
  const [conversations, setConversations] = useState<Record<string, QATurn[]>>(
    {},
  );
  const [voiceConsented, setVoiceConsented] = useState(false);
  const urls = useRef(new Set<string>());
  useEffect(() => {
    const current = urls.current;
    return () => {
      current.forEach((url) => URL.revokeObjectURL(url));
      current.clear();
    };
  }, []);
  function keepAudio(blob: Blob) {
    const url = URL.createObjectURL(blob);
    urls.current.add(url);
    return url;
  }
  function save(record: Knowledge) {
    setRecords((previous) => [
      record,
      ...previous.filter((item) => item.id !== record.id),
    ]);
  }
  function appendQA(recordId: string, turn: QATurn) {
    setConversations((previous) => ({
      ...previous,
      [recordId]: [...(previous[recordId] ?? []), turn],
    }));
  }
  function clearQA(recordId: string) {
    setConversations((previous) => {
      const next = { ...previous };
      delete next[recordId];
      return next;
    });
  }
  return (
    <Context.Provider
      value={{
        draft,
        setDraft,
        records,
        save,
        keepAudio,
        conversations,
        appendQA,
        clearQA,
        voiceConsented,
        setVoiceConsented,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useSession() {
  const session = useContext(Context);
  if (!session) throw new Error("A session is required");
  return session;
}
