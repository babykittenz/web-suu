interface HeadingProps {
  type: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  content: string;
}

export default function Heading({ type, content }: HeadingProps) {
  const Tag = type;
  return <Tag className="font-bold mb-4">{content}</Tag>;
}
