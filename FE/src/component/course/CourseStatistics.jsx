import { BookOpen, Users, DollarSign, Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function StatisticCard({ title, value, icon: Icon, colorClass, bgClass, darkBgClass }) {
    return (
        /* 🌟 Đồng bộ màu nền tối của card tiệp màu hệ thống */
        <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 flex items-start gap-4 hover:shadow-md dark:hover:shadow-none transition-all duration-200">
            <div className={`p-3 rounded-lg ${bgClass} ${darkBgClass} ${colorClass}`}>
                <Icon size={24} />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-slate-400">{title}</p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</h2>
            </div>
        </div>
    );
}

function CourseStatistics({ totalCourses = 0, totalStudents = 0, revenue = 0, rating = 0 }) {
    const { t } = useLanguage(); 

    return (
        /* 🌟 Tinh chỉnh responsive: Sử dụng grid linh hoạt. 
           Nếu chỉ hiển thị 1 card, nó sẽ chiếm diện tích vừa vặn (max-w-md), nếu mở comment các card sau, grid tự động dàn thành 4 cột */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 max-w-full">
            {/* Thẻ: Tổng khóa học */}
            <StatisticCard
                title={t("totalCoursesCount") || "Tổng khóa học"}
                value={totalCourses}
                icon={BookOpen}
                colorClass="text-blue-600 dark:text-blue-400"
                bgClass="bg-blue-50"
                darkBgClass="dark:bg-blue-500/20" /* 🌟 Tinh chỉnh 5: Tăng độ mờ opacity lên /20 giúp icon sáng rõ và nổi bật hẳn trên nền card tối */
            />
            
            {/* Thẻ: Học viên (Mở lại khi cần) */}
            {/* <StatisticCard
                title={t("students") || "Học viên"}
                value={totalStudents}
                icon={Users}
                colorClass="text-emerald-600 dark:text-emerald-400"
                bgClass="bg-emerald-50"
                darkBgClass="dark:bg-emerald-500/20"
            /> */}

            {/* Thẻ: Doanh thu (Mở lại khi cần) */}
            {/* <StatisticCard
                title={t("revenue") || "Doanh thu"}
                value={`${Number(revenue).toLocaleString("vi-VN")} đ`}
                icon={DollarSign}
                colorClass="text-amber-600 dark:text-amber-400"
                bgClass="bg-amber-50"
                darkBgClass="dark:bg-amber-500/20"
            /> */}

            {/* Thẻ: Đánh giá (Mở lại khi cần) */}
            {/* <StatisticCard
                title={t("rating") || "Đánh giá"}
                value={rating}
                icon={Star}
                colorClass="text-rose-600 dark:text-rose-400"
                bgClass="bg-rose-50"
                darkBgClass="dark:bg-rose-500/20"
            /> */}
        </div>
    );
}

export default CourseStatistics;