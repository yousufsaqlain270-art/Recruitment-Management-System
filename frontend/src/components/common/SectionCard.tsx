import { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  children: ReactNode;
};

function SectionCard({ title, children }: SectionCardProps) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-xl font-semibold mb-4">
        {title}
      </h2>

      {children}
    </div>
  );
}

export default SectionCard;