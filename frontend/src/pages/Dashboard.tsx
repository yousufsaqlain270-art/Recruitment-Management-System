import MainLayout from "../components/layout/MainLayout";
import StatCard from "../components/common/StatCard";

function Dashboard() {
  return (
    <MainLayout>
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mb-8">
          Welcome back, Sameer 👋
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard title="Open Roles" value={12} />
          <StatCard title="My Roles" value={4} />
          <StatCard title="Candidates" value={287} />
          <StatCard title="Today's Interviews" value={6} />
        </div>

        <div className="bg-white rounded-xl shadow p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4">
            Recent Activity
          </h2>

          <ul className="space-y-3">
            <li>✅ Candidate Ahmed uploaded</li>
            <li>📄 New role added - Python Developer</li>
            <li>📅 Interview scheduled</li>
            <li>📥 CSV imported successfully</li>
          </ul>
        </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

  <div className="bg-white rounded-xl shadow p-6">

    <h2 className="text-xl font-semibold mb-4">
      Today's Tasks
    </h2>

    <ul className="space-y-3">
      <li>📞 Call Ahmed Khan</li>
      <li>📧 Send offer letter</li>
      <li>📄 Review 15 resumes</li>
      <li>🤝 Client follow-up</li>
    </ul>

  </div>

  <div className="bg-white rounded-xl shadow p-6">

    <h2 className="text-xl font-semibold mb-4">
      Upcoming Interviews
    </h2>

    <ul className="space-y-3">
      <li>10:00 AM - Python Developer</li>
      <li>12:30 PM - HR Executive</li>
      <li>03:00 PM - Business Analyst</li>
    </ul>

  </div>

</div>
      </div>
<div className="bg-white rounded-xl shadow p-6 mt-8">

  <h2 className="text-xl font-semibold mb-4">
    Quick Actions
  </h2>

  <div className="flex flex-wrap gap-4">

    <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
      + Add Candidate
    </button>

    <button className="bg-green-600 text-white px-5 py-3 rounded-lg">
      + Import CSV
    </button>

    <button className="bg-orange-500 text-white px-5 py-3 rounded-lg">
      + Add Role
    </button>

  </div>

</div>
    </MainLayout>
  );
}

export default Dashboard;
