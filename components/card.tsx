import Image from "next/image";
import Link from "next/link";
import { BookOpen, Languages } from "lucide-react";
import { formatDate, type Knowledge } from "@/lib/knowledge";
export function KnowledgeCard({
  record,
  home = false,
}: {
  record: Knowledge;
  home?: boolean;
}) {
  const purpose = {
    Personal: "Preserve traditions",
    Cultural: "Preserve craftsmanship",
    Professional: "Transfer expertise",
  };
  return (
    <Link className="record-card" href={"/library/" + record.id}>
      <div className="card-image">
        {record.image ? (
          <Image
            src={record.image}
            alt=""
            fill
            sizes="(max-width: 650px) 100vw, 33vw"
          />
        ) : (
          <BookOpen size={50} />
        )}
        <span className="category-tag">{record.category}</span>
      </div>
      <div className="card-copy">
        {home && <small className="eyebrow">{purpose[record.category]}</small>}
        <h3>{record.title}</h3>
        <p>{record.description}</p>
        <div className="metadata">
          <Languages size={15} />
          {record.language}
          <i />
          {formatDate(record.date)}
        </div>
      </div>
    </Link>
  );
}
