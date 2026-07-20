import { FiSearch } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext"; // Đảm bảo đường dẫn chính xác

function CourseToolbar({ search, setSearch, onSearch }) {
    const { t } = useLanguage();

    const handleKeyDown = (e) => {
        if (e.key === "Enter") onSearch();
    };

    return (
        /* 🌟 Thay đổi: Đổi shadow-sm thành dark:shadow-none, tinh chỉnh lại border tối hơn để tiệp màu nền */
        <div className="bg-white dark:bg-[#151f32] border border-gray-200 dark:border-slate-800 rounded-xl shadow-sm dark:shadow-none p-4 transition-colors duration-200">
            <div className="flex gap-3">
                {/* Search Input - Chiếm toàn bộ không gian */}
                <div className="relative flex-1">
                    <FiSearch
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-slate-500"
                        size={18}
                    />
                    {/* 🌟 Thay đổi: Giữ nguyên bg-transparent nhưng làm nổi bật border khi focus ở chế độ dark mode */}
                    <input
                        type="text"
                        placeholder={t("searchPlaceholder") || "Tìm kiếm theo tên khóa học..."}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-slate-700 
                        bg-transparent text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500
                        focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:focus:border-blue-500
                        text-sm transition-all"
                    />
                </div>

                {/* Nút Tìm kiếm - Kích thước đồng bộ */}
                <button
                    onClick={onSearch}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg font-medium text-sm transition-all shadow-sm cursor-pointer"
                >
                    {t("searchButton") || "Tìm kiếm"}
                </button>
            </div>
        </div>
    );
}

export default CourseToolbar;