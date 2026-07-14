import { X, User, DollarSign, Building2, CheckCircle, Users, Star } from "lucide-react";

// Hàm helper để render Badge trạng thái khóa học
function StatusBadge({ status }) {
    const config = {
        PUBLISHED: { text: "Đã xuất bản", className: "bg-green-50 text-green-700 border-green-200" },
        DRAFT: { text: "Bản nháp", className: "bg-gray-50 text-gray-600 border-gray-200" }
    };

    const current = config[status] || { text: status, className: "bg-blue-50 text-blue-700 border-blue-200" };

    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${current.className}`}>
            {status === "PUBLISHED" && <CheckCircle size={12} />}
            {current.text}
        </span>
    );
}

function CourseDetailModal({ open, course, onClose }) {
    if (!open || !course) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-5 animate-fade-in">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-gray-100">
                
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 px-8 py-5 flex justify-between items-center z-10">
                    <div>
                        <div className="flex items-center gap-3">
                            <h2 className="text-xl font-bold text-gray-900">Chi tiết khóa học</h2>
                            <StatusBadge status={course.courseStatus} />
                        </div>
                        <p className="text-gray-400 text-xs mt-1">ID: {course.id}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="grid lg:grid-cols-2 gap-8 p-8">
                    
                    {/* Left Panel: Media (Thumbnail & Video) */}
                    <div className="space-y-6">
                        <div className="aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm relative">
                            {course.thumbnailUrl ? (
                                <img
                                    src={course.thumbnailUrl}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                                    Không có ảnh hiển thị
                                </div>
                            )}
                        </div>

                        {course.videoUrl && (
                            <div className="pt-2">
                                <h3 className="font-semibold text-gray-800 text-sm mb-3">
                                    Video giới thiệu
                                </h3>
                                <div className="rounded-xl overflow-hidden border border-gray-200 bg-black shadow-sm">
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
                            <h1 className="text-2xl font-bold text-gray-900 leading-snug">
                                {course.title}
                            </h1>
                        </div>

                        {/* Thẻ lưới thông tin bao gồm cả các trường dự phòng phát triển tương lai */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50/60 border border-gray-100 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                    <User size={15} />
                                    Giảng viên
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-gray-800">
                                    {course.teacherName || "Chưa cập nhật"}
                                </p>
                            </div>

                            <div className="bg-gray-50/60 border border-gray-100 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                    <Building2 size={15} />
                                    Tổ chức giáo dục
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-gray-800 truncate" title={course.organizationName}>
                                    {course.organizationName || "Hệ thống chung"}
                                </p>
                            </div>

                            <div className="bg-gray-50/60 border border-gray-100 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                    <Users size={15} />
                                    Học viên
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-gray-800">
                                    {course.totalStudents ?? 0}
                                </p>
                            </div>

                            <div className="bg-gray-50/60 border border-gray-100 rounded-xl p-4">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                    <Star size={15} />
                                    Đánh giá
                                </div>
                                <p className="mt-1.5 text-sm font-semibold text-amber-500 flex items-center gap-1">
                                    ⭐ {course.rating ?? "Chưa có"}
                                </p>
                            </div>

                            <div className="bg-gray-50/60 border border-gray-100 rounded-xl p-4 col-span-2">
                                <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                    <DollarSign size={15} />
                                    Giá khóa học
                                </div>
                                <p className="mt-1.5 text-base font-bold text-emerald-600">
                                    {course.price && Number(course.price) > 0
                                        ? Number(course.price).toLocaleString("vi-VN") + " đ"
                                        : "Miễn phí"}
                                </p>
                            </div>
                        </div>

                        {/* Khối mô tả khóa học */}
                        <div>
                            <h3 className="font-semibold text-gray-800 text-sm mb-2.5">
                                Mô tả nội dung
                            </h3>
                            <div className="border border-gray-150 rounded-xl p-5 bg-white text-gray-600 text-sm whitespace-pre-wrap leading-relaxed shadow-inner-sm">
                                {course.description || <span className="text-gray-400 italic">Chưa có mô tả chi tiết cho khóa học này.</span>}
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="border-t border-gray-100 px-8 py-4 flex justify-end bg-gray-50/50">
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-gray-950 text-white hover:bg-gray-800 rounded-lg text-sm font-medium transition"
                    >
                        Đóng cửa sổ
                    </button>
                </div>

            </div>
        </div>
    );
}

export default CourseDetailModal;