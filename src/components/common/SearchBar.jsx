export default function SearchBar() {
  return (
    <div className="py-6 flex justify-center">
      <div className="flex items-center bg-white border rounded-full shadow-md px-4 py-2 gap-4 w-full max-w-3xl">
        <input
          className="flex-1 text-sm focus:outline-none"
          placeholder="도시나 명소로 검색"
        />
        <span className="w-px h-6 bg-gray-300" />
        <input
          type="date"
          className="text-sm focus:outline-none"
        />
        <span className="w-px h-6 bg-gray-300" />
        <input
          className="w-20 text-sm focus:outline-none"
          placeholder="게스트"
        />
        <button className="bg-rose-500 text-white rounded-full px-4 py-2 text-sm">
          🔍
        </button>
      </div>
    </div>
  );
}
