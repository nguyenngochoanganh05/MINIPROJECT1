import { FiSearch } from "react-icons/fi";

function CourseToolbar({ search, setSearch, onSearch }) {
    const handleKeyDown = (e) => {
        if (e.key === "Enter") onSearch();
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex gap-3">
                {/* Search Input - Chiếm toàn bộ không gian */}
                <div className="relative flex-1">
                    <FiSearch
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                    />
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo tên khóa học..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 
                        focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 
                        text-sm transition-all"
                    />
                </div>

                {/* Nút Tìm kiếm - Kích thước đồng bộ */}
                <button
                    onClick={onSearch}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-all"
                >
                    Tìm kiếm
                </button>
            </div>
        </div>
    );
}

export default CourseToolbar;