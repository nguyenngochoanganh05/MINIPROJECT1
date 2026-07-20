import { X, User, DollarSign, Building2, CheckCircle, Users, Star } from "lucide-react";
import StatusBadge from "../common/StatusBadge";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function CourseDetailModal({ open, course, onClose }) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa

    if (!open || !course) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-5 animate-fade-in backdrop-blur-sm">
            {/* Modal Container */}
            <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-slate-800 transition-colors duration-200">
                
                {/* Header (Sticky) */}
                <div className="sticky top-0 bg-white dark:bg-[#151f32] border-b border-gray-100 dark:border-slate-800 px-8 py-5 flex justify-between items-center z-10 transition-colors duration-200">
                    <div>
                        <div className="flex items-center gap-3">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                {t("courseDetail") || "Chi tiết khóa học"}
                            </h2>
                            <StatusBadge status={course.courseStatus} />
                        </div>
                        <p className="text-gray-400 dark:text-slate-500 text-xs mt-1">ID: {course.id}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg text-gray-400 hover:bg-gray-50 dark:hover:bg-slate-800 hover:text-gray-600 dark:hover:text-slate-200 transition cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body Content */}
                <div className="grid lg:grid-cols-2 gap-8 p-8 dark:bg-[#0f172a]/40 transition-colors duration-200">
                    
                    {/* Left Panel: Media (Thumbnail & Video) */}
                    <div className="space-y-6">
                        {/* Thumbnail View */}
                        <div className="aspect-video rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800 shadow-sm relative">
                            {course.thumbnailUrl ? (
                                <img
                                    src={course.thumbnailUrl}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-slate-500 text-sm">
                                    {t("noThumbnail") || "Không có ảnh hiển thị"}
                                </div>
                            )}
                        </div>

                        {/* Video Preview */}
                        {course.videoUrl && (
                            <div className="pt-2">
                                <h3 className="font-semibold text-gray-800 dark:text-slate-200 text-sm mb-3">
                                    {t("introVideo") || "Video giới thiệu"}
                                </h3>
                                <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-slate-800 bg-black shadow-sm">
                                    <video
                                        controls
                                        className="w-full aspect-video object-contain"
                                        src={course.videoUrl}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Panel: Information Grid */}
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-snug">
                                {course.title}
                            </h1>
                        </div>

                        {/* Metadata Cards Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            {/* Instructor Card */}
                            <div className="bg-gray-50/60 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800/80 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-slate-400">
                                    <User size={15} />
                                    {t("thInstructor") || "Giảng viên"}
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-gray-800 dark:text-slate-200">
                                    {course.teacherName || (t("notUpdated") || "Chưa cập nhật")}
                                </p>
                            </div>

                            {/* Organization Card */}
                            <div className="bg-gray-50/60 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800/80 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-slate-400">
                                    <Building2 size={15} />
                                    {t("organization") || "Tổ chức giáo dục"}
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-gray-800 dark:text-slate-200 truncate" title={course.organizationName}>
                                    {course.organizationName || (t("systemCommon") || "Hệ thống chung")}
                                </p>
                            </div>

                            {/* Total Students Card */}
                            <div className="bg-gray-50/60 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800/80 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-slate-400">
                                    <Users size={15} />
                                    {t("thStudentsCount") || "Học viên"}
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-gray-800 dark:text-slate-200">
                                    {course.totalStudents ?? 0}
                                </p>
                            </div>

                            {/* Rating Card */}
                            <div className="bg-gray-50/60 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800/80 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-slate-400">
                                    <Star size={15} />
                                    {t("thRating") || "Đánh giá"}
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-amber-500 flex items-center gap-1">
                                    ⭐ {course.rating ?? (t("noRating") || "Chưa có")}
                                </p>
                            </div>

                            {/* Price Card */}
                            <div className="bg-gray-50/60 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800/80 rounded-xl p-4 col-span-2">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-slate-400">
                                    <DollarSign size={15} />
                                    {t("thPrice") || "Giá khóa học"}
                                </div>
                                <p className="mt-1.5 text-base font-bold text-emerald-600 dark:text-emerald-400">
                                    {course.price && Number(course.price) > 0
                                        ? Number(course.price).toLocaleString("vi-VN") + " đ"
                                        : (t("priceFree") || "Miễn phí")}
                                </p>
                            </div>
                        </div>

                        {/* Description Block */}
                        <div>
                            <h3 className="font-semibold text-gray-800 dark:text-slate-200 text-sm mb-2.5">
                                {t("descriptionContent") || "Mô tả nội dung"}
                            </h3>
                            <div className="border border-gray-150 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-[#151f32] text-gray-600 dark:text-slate-300 text-sm whitespace-pre-wrap leading-relaxed shadow-inner-sm">
                                {course.description || (
                                    <span className="text-gray-400 dark:text-slate-500 italic">
                                        {t("noDescription") || "Chưa có mô tả chi tiết cho khóa học này."}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 dark:border-slate-800 px-8 py-4 flex justify-end bg-gray-50/50 dark:bg-[#151f32] transition-colors duration-200">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-gray-950 hover:bg-gray-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition cursor-pointer"
                    >
                        {t("closeWindow") || "Đóng cửa sổ"}
                    </button>
                </div>

            </div>
        </div>
    );
}

export default CourseDetailModal;