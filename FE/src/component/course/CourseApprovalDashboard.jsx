import { useState } from "react";
import CourseRowApproval from "./CourseRowApproval";
import { CourseApi } from "../../api/courseApi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function CourseApprovalDashboard({ courses = [], loading = false, onRefresh, onApprove, onReject }) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa hệ thống
    const [actionLoading, setActionLoading] = useState(false);

    // Lọc ra các khóa học chưa được PUBLISHED
    const pendingCourses = courses.filter(
        c => c.courseStatus === "DRAFT" || c.courseStatus === "PENDING"
    );

    // Màn hình loading đồng bộ theme hệ thống
    if (loading || actionLoading) {
        return (
            <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-sm border border-gray-200 dark:border-slate-800 p-16 text-center transition-colors duration-200">
                <p className="text-gray-500 dark:text-slate-400 font-medium">
                    {t("processingData") || "Đang xử lý dữ liệu..."}
                </p>
            </div>
        );
    }

    return (
        /* 🌟 Khung Dashboard bo góc mềm và đổi màu nền tối */
        <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-sm border border-gray-200 dark:border-slate-800 overflow-hidden transition-colors duration-200">
            <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                    {/* Table Header */}
                    <thead className="bg-gray-50 dark:bg-[#0f172a]/50 border-b border-gray-200 dark:border-slate-800 transition-colors duration-200">
                        <tr className="text-sm font-semibold text-gray-600 dark:text-slate-300">
                            <th className="px-6 py-4 w-24 text-left">{t("thumbnailImage") || "Ảnh"}</th>
                            <th className="px-6 py-4 text-left">{t("thCourse") || "Khóa học"}</th>
                            <th className="px-6 py-4 text-left">{t("thInstructor") || "Giảng viên"}</th>
                            <th className="px-6 py-4 text-center">{t("thStatus") || "Trạng thái hiện tại"}</th>
                            <th className="px-6 py-4 text-center">{t("thPrice") || "Giá đề xuất"}</th>
                            <th className="px-6 py-4 text-center">{t("approvalAction") || "Xử lý phê duyệt"}</th>
                        </tr>
                    </thead>
                    
                    {/* Table Body */}
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 transition-colors duration-200">
                        {pendingCourses.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-14 text-sm font-medium text-gray-500 dark:text-slate-400 bg-transparent">
                                    {t("noPendingCourses") || "Không có khóa học nào đang chờ phê duyệt."}
                                </td>
                            </tr>
                        ) : (
                            pendingCourses.map(course => (
                                <CourseRowApproval
                                    key={course.id}
                                    course={course}
                                    onApprove={onApprove} 
                                    onReject={onReject}   
                                />
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CourseApprovalDashboard;