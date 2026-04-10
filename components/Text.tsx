interface TextProps {
  type: "p" | "li";
  content: string;
}

export default function Text({ type, content }: TextProps) {
  const Tag = type;
  return (
    <Tag className={`${type === "p" ? "text-lg mb-6" : "mb-2"}`}>{content}</Tag>
  );
}
