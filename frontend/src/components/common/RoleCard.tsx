type RoleCardProps = {
  title: string;
  client: string;
  experience: string;
  budget: string;
  recruiter: string;
  location: string;
  openings: number;
  status: string;
};

function RoleCard({
  title,
  client,
  experience,
  budget,
  recruiter,
  location,
  openings,
  status,
}: RoleCardProps) {
  return (
    <div className="bg-white rounded-xl shadow border p-6">
      <h2 className="text-xl font-semibold">{title}</h2>

      <p className="text-gray-500 mt-1">{client}</p>

      <div className="mt-4 space-y-2 text-sm">
        <p><strong>Experience:</strong> {experience}</p>
        <p><strong>Budget:</strong> {budget}</p>
        <p><strong>Location:</strong> {location}</p>
        <p><strong>Recruiter:</strong> {recruiter}</p>
        <p><strong>Openings:</strong> {openings}</p>
        <p>
          <strong>Status:</strong>
          <span className="text-green-600 font-medium ml-2">
            {status}
          </span>
        </p>
      </div>

      <button className="mt-6 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
        View Details
      </button>
    </div>
  );
}

export default RoleCard;