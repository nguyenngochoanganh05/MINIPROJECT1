import React from "react";
import CourseRow from "./CourseRow";
import Pagination from "../common/Pagination";
import { ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react"; 
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Import đa ngôn ngữ

function CourseTable({
    courses = [],
    paging = {
        page: 1,
        totalPages: 1,
        totalElements: 0,
    },
    loading = false,
    onView,
    onEdit,
    onDelete,
    onPageChange,
    sortCriteria = ["id,desc"],
    onSortChange
}) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật

    // HÀM XỬ LÝ CHU KỲ 3 TRẠNG THÁI DỰA TRÊN MẶC ĐỊNH ID,DESC
    const handleHeaderClick = (field) => {
        if (!onSortChange) return;

        const currentSort = sortCriteria.find(s => s.startsWith(field));

        if (!currentSort) {
            onSortChange([`${field},desc`]);
        } else {
            const direction = currentSort.split(",")[1];
            
            if (direction === "desc") {
                onSortChange([`${field},asc`]);
            } else if (direction === "asc") {
                onSortChange(["id,desc"]); 
            }
        }
        
        if (onPageChange) onPageChange(1);
    };

    // HÀM RENDER ICON ĐỘNG CHO TỪNG TIÊU ĐỀ CỘT
    const renderSortIcon = (field) => {
        const currentSort = sortCriteria.find(s => s.startsWith(field));
        
        if (!currentSort) {
            return <ArrowUpDown size={14} className="text-gray-400 dark:text-slate-400 opacity-70 group-hover:opacity-100 transition-opacity ml-1.5 inline-block" />;
        }
        
        const direction = currentSort.split(",")[1];
        
        return direction === "desc" 
            ? <ArrowDown size={14} className="text-blue-600 dark:text-blue-400 font-bold ml-1.5 shrink-0 transition-all" />
            : <ArrowUp size={14} className="text-blue-600 dark:text-blue-400 font-bold ml-1.5 shrink-0 transition-all" />;
    };

    // TRẠNG THÁI LOADING TÍCH HỢP DARK MODE
    if (loading) {
        return (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 p-16 text-center transition-colors">
                <p className="text-gray-500 dark:text-slate-400">
                    {t("loadingCourses") || "Đang tải danh sách khóa học..."}
                </p>
            </div>
        );
    }

    return (
        // 🌟 Bổ sung dark:bg-slate-800 và dark:border-slate-700 cho khung viền bao quanh
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-200 dark:border-slate-700 overflow-hidden transition-colors">
            <div className="w-full overflow-x-auto">
                <table className="w-full border-collapse">
                    {/* 🌟 Phần tiêu đề bảng (Thành phần thay đổi lớn nhất để chống lệch tông màu sáng/tối) */}
                    <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 transition-colors">
                        <tr className="text-sm font-semibold text-gray-600 dark:text-slate-300">
                            
                            {/* CỘT TÊN KHÓA HỌC */}
                            <th 
                                onClick={() => handleHeaderClick("title")}
                                className="px-6 py-4 text-left cursor-pointer hover:bg-gray-100/70 dark:hover:bg-slate-800/60 select-none group transition-colors"
                            >
                                <div className="flex items-center">
                                    {t("thCourse") || "Khóa học"} {renderSortIcon("title")}
                                </div>
                            </th>
                            
                            <th className="px-6 py-4 text-left">
                                {t("thInstructor") || "Giảng viên"}
                            </th>
                            
                            <th className="px-6 py-4 text-center w-36">
                                {t("thStatus") || "Trạng thái"}
                            </th>
                            
                            {/* CỘT GIÁ CẢ */}
                            <th 
                                onClick={() => handleHeaderClick("price")}
                                className="px-6 py-4 text-center cursor-pointer hover:bg-gray-100/70 dark:hover:bg-slate-800/60 select-none group transition-colors w-32"
                            >
                                <div className="flex items-center justify-center">
                                    {t("thPrice") || "Giá"} {renderSortIcon("price")}
                                </div>
                            </th>
                            
                            <th className="px-6 py-4 text-center w-28">
                                {t("thStudentsCount") || "Học viên"}
                            </th>
                            
                            <th className="px-6 py-4 text-center w-28">
                                {t("thRating") || "Đánh giá"}
                            </th>
                            
                            <th className="px-6 py-4 text-center w-36">
                                {t("thActions") || "Thao tác"}
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-700">
                        {
                            courses.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="text-center py-14 text-gray-500 dark:text-slate-400 text-sm font-medium bg-white dark:bg-slate-800"
                                    >
                                        {t("noCoursesAvailable") || "Chưa có khóa học nào."}
                                    </td>
                                </tr>
                            ) : (
                                courses.map(course => (
                                    <CourseRow
                                        key={course.id}
                                        course={course}
                                        onView={onView}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                    />
                                ))
                            )
                        }
                    </tbody>
                </table>
            </div>

            {/* 🌟 Footer Phân Trang thích ứng Dark Mode hoàn toàn */}
            <div className="border-t border-gray-200 dark:border-slate-700 bg-gray-50/70 dark:bg-slate-900/40 px-6 py-4 flex justify-between items-center transition-colors">
                <div className="text-sm text-gray-500 dark:text-slate-400 font-medium">
                    {t("totalCoursesCount") || "Tổng số khóa học:"}
                    <span className="font-bold text-gray-800 dark:text-white ml-2">
                        {paging.totalElements}
                    </span>
                </div>
                <Pagination
                    currentPage={paging.page}
                    totalPages={paging.totalPages}
                    onPageChange={onPageChange}
                />
            </div>
        </div>
    );
}

export default CourseTable;