import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function Pagination({ currentPage, totalPages, onPageChange }) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật

    // Xử lý chuỗi hiển thị số trang động (Ví dụ: "Trang 1 / 10" hoặc "Page 1 of 10")
    const pageText = t("pageDisplay") 
        ? t("pageDisplay").replace("{current}", currentPage).replace("{total}", totalPages || 1)
        : `Trang ${currentPage} / ${totalPages || 1}`;

    return (
        <div className="flex items-center justify-center gap-4 mt-6 transition-colors duration-200">
            {/* Nút Trước */}
            <button
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="px-4 py-2 border border-gray-200 dark:border-slate-800 rounded-md 
                text-gray-700 dark:text-slate-300 bg-white dark:bg-[#151f32]
                disabled:opacity-40 disabled:cursor-not-allowed 
                hover:bg-gray-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
                ← {t("paginationPrev") || "Trước"}
            </button>

            {/* Hiển thị Trang X / Y */}
            <span className="font-medium text-gray-700 dark:text-slate-300">
                {pageText}
            </span>

            {/* Nút Sau */}
            <button
                disabled={currentPage >= totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="px-4 py-2 border border-gray-200 dark:border-slate-800 rounded-md 
                text-gray-700 dark:text-slate-300 bg-white dark:bg-[#151f32]
                disabled:opacity-40 disabled:cursor-not-allowed 
                hover:bg-gray-50 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
                {t("paginationNext") || "Sau"} →
            </button>
        </div>
    );
}

export default Pagination;