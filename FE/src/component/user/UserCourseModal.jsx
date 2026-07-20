import { useEffect, useState } from "react";
import { UserCourseApi } from "../../api/userCourseApi";
import EmptyState from "../common/EmptyState";
import Loading from "../common/Loading"; // Sử dụng Loading component chung của hệ thống để đồng bộ UI
import { X } from "lucide-react"; // Sử dụng icon của lucide để đồng bộ giao diện nâng cao
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật hệ thống

function UserCourseModal({ open, userId, onClose }) {
    const { t } = useLanguage(); // 🌟 Khởi tạo hook dịch thuật hệ thống
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open && userId) {
            setLoading(true);
            UserCourseApi.findByUserId(userId)
                .then(res => {
                    setCourses(Array.isArray(res.data) ? res.data : []);
                })
                .catch(() => {
                    setCourses([]);
                    alert(t("loadCoursesError") || "Không tải được danh sách khóa học");
                })
                .finally(() => setLoading(false));
        }
    }, [open, userId, t]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 flex items-center justify-center z-50 p-4 transition-opacity duration-200">
            <div className="bg-white dark:bg-[#151f32] rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800/60 transition-colors duration-200 animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[85vh]">
                
                {/* Modal Header */}
                <div className="p-5 border-b border-gray-100 dark:border-slate-800/80 flex justify-between items-center bg-white dark:bg-[#151f32] transition-colors duration-200">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight">
                        {t("viewEnrolledCourses") || "Danh sách khóa học đã đăng ký"}
                    </h3>
                    <button 
                        onClick={onClose} 
                        className="p-1.5 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition cursor-pointer"
                    >
                        <X size={18} />
                    </button>
                </div>
                
                {/* Modal Content */}
                <div className="p-6 overflow-y-auto flex-grow bg-white dark:bg-[#151f32] transition-colors duration-200">
                    {loading ? (
                        <div className="py-12 flex items-center justify-center">
                            <Loading />
                        </div>
                    ) : courses.length > 0 ? (
                        <div className="space-y-3">
                            {courses.map(item => (
                                <div 
                                    key={item.id} 
                                    className="p-4 border border-gray-100 dark:border-slate-800/60 rounded-xl bg-gray-50 dark:bg-[#0f172a]/40 hover:bg-gray-100 dark:hover:bg-[#0f172a]/80 transition-all duration-150"
                                >
                                    <p className="font-semibold text-sm text-gray-900 dark:text-slate-200 tracking-wide">
                                        {item.courseName || t("unknownCourse") || "Khóa học không xác định"}
                                    </p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState 
                            title={t("noCoursesFound") || "Không có khóa học"} 
                            description={t("noRegisteredCoursesDesc") || "Người dùng này hiện chưa đăng ký khóa học nào."} 
                        />
                    )}
                </div>

                {/* Modal Footer */}
                <div className="p-4 border-t border-gray-100 dark:border-slate-800/80 bg-gray-50 dark:bg-[#0f172a]/30 flex justify-end transition-colors duration-200">
                    <button 
                        onClick={onClose} 
                        className="px-5 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white dark:text-slate-200 rounded-xl font-semibold text-sm shadow-sm transition active:scale-98 cursor-pointer"
                    >
                        {t("closeWindow") || "Đóng"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UserCourseModal;