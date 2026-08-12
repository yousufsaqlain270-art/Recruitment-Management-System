type Props = {
  search: string;
  setSearch: (value: string) => void;
};

function CandidateSearch({
  search,
  setSearch,
}: Props) {
  return (
    <input
      type="text"
      placeholder="🔍 Search Candidate by Name, Email, Phone Number"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full md:w-96 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
    />
  );
}

export default CandidateSearch;