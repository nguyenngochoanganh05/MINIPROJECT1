import { useEffect, useState } from "react";
import { FiEdit2, FiImage, FiVideo, FiX } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc thư mục của bạn

function EditCourseModal({
    open,
    course,
    loading = false,
    onClose,
    onSave
}) {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật hệ thống

    const [form, setForm] = useState({
        title: "",
        teacherName: "",
        description: "",
        price: ""
    });
    const [thumbnail, setThumbnail] = useState(null);
    const [video, setVideo] = useState(null);

    useEffect(() => {
        if (course) {
            setForm({
                title: course.title || "",
                teacherName: course.teacherName || "",
                description: course.description || "",
                price: course.price || ""
            });
            setThumbnail(null);
            setVideo(null);
        }
    }, [course]);

    if (!open || !course) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append("title", form.title);
        data.append("teacherName", form.teacherName);
        data.append("description", form.description);
        data.append("price", form.price);
        if (thumbnail) {
            data.append("thumbnail", thumbnail);
        }
        if (video) {
            data.append("video", video);
        }
        onSave(course.id, data);
    };

    return (
        /* 🌟 Nền mờ phủ ngoài modal */
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-5 animate-fade-in backdrop-blur-sm">
            {/* Modal Container */}
            <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-gray-100 dark:border-slate-800 transition-colors duration-200">
                
                {/* Header (Sticky) */}
                <div className="sticky top-0 bg-white dark:bg-[#151f32] flex justify-between items-center border-b border-gray-100 dark:border-slate-800 px-6 py-5 z-10 transition-colors duration-200">
                    <div className="flex items-center gap-3">
                        <FiEdit2 className="text-blue-600 dark:text-blue-400" size={18} />
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                            {t("editCourse") || "Chỉnh sửa khóa học"}
                        </h2>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 p-2 rounded-xl transition-all cursor-pointer"
                    >
                        <FiX size={22}/>
                    </button>
                </div>

                {/* Form Body */}
                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-6 dark:bg-[#0f172a]/40 transition-colors duration-200"
                >
                    {/* Tên khóa học */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                            {t("courseName") || "Tên khóa học"}
                        </label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            className="mt-2 w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            required
                        />
                    </div>

                    {/* Giảng viên & Giá */}
                    <div className="grid md:grid-cols-2 gap-5">
                        <div>
                            <label className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                                {t("thInstructor") || "Giảng viên"}
                            </label>
                            <input
                                name="teacherName"
                                value={form.teacherName}
                                onChange={handleChange}
                                className="mt-2 w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            />
                        </div>
                        <div>
                            <label className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                                {t("thPrice") || "Giá"}
                            </label>
                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                className="mt-2 w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm"
                            />
                        </div>
                    </div>

                    {/* Mô tả */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-slate-300">
                            {t("descriptionContent") || "Mô tả"}
                        </label>
                        <textarea
                            rows={5}
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="mt-2 w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-900 dark:text-slate-100 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-sm resize-none"
                        />
                    </div>

                    {/* Thumbnail */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 flex items-center gap-2">
                            <FiImage className="text-gray-400 dark:text-slate-400" />
                            {t("thumbnailImage") || "Ảnh đại diện"}
                        </label>
                        {course.thumbnailUrl && (
                            <div className="mt-3 aspect-video max-w-xs rounded-xl overflow-hidden border border-gray-100 dark:border-slate-800 shadow-sm bg-gray-50 dark:bg-slate-800">
                                <img
                                    src={course.thumbnailUrl}
                                    alt="Current thumbnail"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}
                        <input
                            type="file"
                            accept="image/*"
                            className="mt-3 text-sm text-gray-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-500/10 dark:file:text-blue-400 hover:file:bg-blue-100 dark:hover:file:bg-blue-500/20 file:cursor-pointer cursor-pointer"
                            onChange={(e) => setThumbnail(e.target.files[0])}
                        />
                    </div>

                    {/* Video */}
                    <div>
                        <label className="text-sm font-semibold text-gray-700 dark:text-slate-300 flex items-center gap-2">
                            <FiVideo className="text-gray-400 dark:text-slate-400" />
                            {t("introVideo") || "Video giới thiệu"}
                        </label>
                        {course.video && (
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 bg-gray-50 dark:bg-[#151f32] border border-gray-100 dark:border-slate-800 p-2.5 rounded-xl inline-block">
                                🎥 {t("currentVideo") || "Video hiện tại:"} <span className="font-mono text-blue-600 dark:text-blue-400">{course.video}</span>
                            </p>
                        )}
                        <div className="block">
                            <input
                                type="file"
                                accept="video/*"
                                className="mt-3 text-sm text-gray-500 dark:text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 dark:file:bg-blue-500/10 dark:file:text-blue-400 hover:file:bg-blue-100 dark:hover:file:bg-blue-500/20 file:cursor-pointer cursor-pointer"
                                onChange={(e) => setVideo(e.target.files[0])}
                            />
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="border-t border-gray-100 dark:border-slate-800 pt-5 flex justify-end gap-3 bg-transparent">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 bg-white dark:bg-[#151f32] hover:bg-gray-50 dark:hover:bg-slate-800 font-medium text-sm transition-all active:scale-[0.98] cursor-pointer"
                        >
                            {t("cancel") || "Hủy"}
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center min-w-[120px]"
                        >
                            {loading ? (t("saving") || "Đang lưu...") : (t("saveChanges") || "Lưu thay đổi")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditCourseModal;