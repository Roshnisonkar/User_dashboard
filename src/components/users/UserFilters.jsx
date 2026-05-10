import Input from "../common/Input";

const UserFilters = ({
  search,
  setSearch,
  gender,
  setGender,
  sortName,
  setSortName,
  sortAge,
  setSortAge,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">

      <Input
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border rounded-xl px-4 py-3 outline-none w-full"
      />

      <select
        value={gender}
        onChange={(e) => setGender(e.target.value)}
        className="border rounded-xl px-4 py-3 outline-none"
      >
        <option value="">All Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

      <select
        value={sortName}
        onChange={(e) => setSortName(e.target.value)}
        className="border rounded-xl px-4 py-3 outline-none"
      >
        <option value="">Sort Name</option>
        <option value="asc">A-Z</option>
        <option value="desc">Z-A</option>
      </select>

      <select
        value={sortAge}
        onChange={(e) => setSortAge(e.target.value)}
        className="border rounded-xl px-4 py-3 outline-none"
      >
        <option value="">Sort Age</option>
        <option value="asc">Low-High</option>
        <option value="desc">High-Low</option>
      </select>
    </div>
  );
};

export default UserFilters;