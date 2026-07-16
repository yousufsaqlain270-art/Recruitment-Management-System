type Props = {
  title: string;
  value: number;
};

function SummaryCard({ title, value }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-5">

      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <p className="text-3xl font-bold mt-2 text-blue-600">
        {value}
      </p>

    </div>
  );
}

export default SummaryCard;