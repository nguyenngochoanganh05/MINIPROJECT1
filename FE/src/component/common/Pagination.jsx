function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div className="flex items-center justify-center gap-4 mt-6">
            {/* Nút Trước */}
            <button
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
                className="px-4 py-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
                ← Trước
            </button>

            {/* Hiển thị Trang X / Y */}
            <span className="font-medium text-gray-700">
                Trang {currentPage} / {totalPages || 1}
            </span>

            {/* Nút Sau */}
            <button
                disabled={currentPage >= totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                className="px-4 py-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
            >
                Sau →
            </button>
        </div>
    );
}

export default Pagination;