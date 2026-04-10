interface CardProps {
  children: React.ReactNode;
}

export default function Card({ children }: CardProps) {
  return (
    <div className="border border-gray-200 rounded-xl p-8 flex flex-col items-center text-center gap-4 shadow-sm">
      {children}
    </div>
  );
}
