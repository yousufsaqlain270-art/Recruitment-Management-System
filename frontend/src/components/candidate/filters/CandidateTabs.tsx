type Props = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const tabs = [
  "Unscreened Candidates",
  "Active Pipeline",
  "Rejected / NI",
];

function CandidateTabs({
  activeTab,
  setActiveTab,
}: Props) {
  return (
    <div className="flex gap-3 mb-6">

      {tabs.map((tab) => (

        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-5 py-2 rounded-lg font-medium transition ${
            activeTab === tab
              ? "bg-blue-600 text-white"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {tab}
        </button>

      ))}

    </div>
  );
}

export default CandidateTabs;