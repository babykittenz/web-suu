interface SectionProps {
  type: "one-column" | "full-width";
  children: React.ReactNode;
}

export default function Section({ type, children }: SectionProps) {
  return (
    <section
      className={`mb-12 ${type === "one-column" ? "max-w-3xl mx-auto px-4" : "w-full"}`}
    >
      {children}
    </section>
  );
}
