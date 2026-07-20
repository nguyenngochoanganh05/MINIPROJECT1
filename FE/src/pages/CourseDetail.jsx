import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CourseApi } from "../api/courseApi";
import { UserCourseApi } from "../api/userCourseApi";
import { FileApi } from "../api/fileApi";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import {
    BookOpen, User, PlayCircle, Lock, Clock, ChevronDown, ChevronUp,
    FileText, Video, HelpCircle, Star, Users, Signal,
    ChevronRight, Home
} from "lucide-react";

// MOCK DATA BÀI GIẢNG 
const MOCK_LECTURES = [
    {
        id: 1,
        sectionTitle: "Chương 1: Tổng quan và Kiến thức nền tảng",
        items: [
            { id: 101, title: "1.1 Giới thiệu tổng quan về lộ trình học", type: "video", duration: "12:45", isPreview: true },
            { id: 102, title: "1.2 Các công cụ cần thiết và hướng dẫn cài đặt", type: "document", duration: "8 phút đọc", isPreview: true },
            { id: 103, title: "1.3 Bài tập trắc nghiệm củng cố chương 1", type: "quiz", duration: "15 phút", isPreview: false }
        ]
    },
    {
        id: 2,
        sectionTitle: "Chương 2: Thực hành và Đi sâu vào thực tế",
        items: [
            { id: 201, title: "2.1 Bắt đầu xây dựng cấu trúc ứng dụng đầu tiên", type: "video", duration: "25:30", isPreview: false },
            { id: 202, title: "2.2 Quản lý vòng đời dữ liệu và xử lý bất đồng bộ", type: "video", duration: "18:15", isPreview: false },
            { id: 203, title: "2.3 Tài liệu mã nguồn mẫu chương 2", type: "document", duration: "10 phút đọc", isPreview: false }
        ]
    }
];

const ItemIcon = ({ type }) => {
    if (type === "video") return <Video size={16} className="text-blue-500 shrink-0" />;
    if (type === "quiz") return <HelpCircle size={16} className="text-amber-500 shrink-0" />;
    return <FileText size={16} className="text-slate-400 dark:text-slate-500 shrink-0" />;
};

function CourseDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { t, currentLanguage } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống
    
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(false);
    const [expandedSections, setExpandedSections] = useState({ 0: true });

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await CourseApi.getById(id);
                const data = response.data || response;
                let thumbnailUrl = null;
                let videoUrl = null;
                
                try {
                    if (data.thumbnail) {
                        const res = await FileApi.getPublicFileUrl(data.thumbnail);
                        thumbnailUrl = res.data?.data || res.data;
                    }
                    if (data.video) {
                        const res = await FileApi.getPublicFileUrl(data.video);
                        videoUrl = res.data?.data || res.data;
                    }
                } catch (err) {
                    console.error("Lỗi lấy URL file:", err);
                }
                
                setCourse({
                    ...(data.data || data),
                    thumbnailUrl,
                    videoUrl,
                });
            } catch (err) {
                console.error("Lỗi lấy chi tiết khóa học:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    const handleRegister = async () => {
        if (!user) {
            alert(t("loginRequiredToEnroll") || "Bạn cần đăng nhập để đăng ký!");
            navigate("/login");
            return;
        }
        setRegistering(true);
        try {
            await UserCourseApi.create({
                userId: user.id,
                courseId: Number(id),
            });
            alert(t("enrollSuccess") || "Đăng ký khóa học thành công!");
            navigate("/");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || t("enrollFailed") || "Đăng ký thất bại!");
        } finally {
            setRegistering(false);
        }
    };

    const toggleSection = (index) => {
        setExpandedSections(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const getSectionSummary = (items) => {
        const videoCount = items.filter(i => i.type === "video").length;
        const totalItems = items.length;
        const lessonsStr = t("lessonsCount")?.replace("{count}", totalItems) || `${totalItems} bài học`;
        const videosStr = videoCount ? ` • ${t("videosCount")?.replace("{count}", videoCount) || `${videoCount} video`}` : "";
        return `${lessonsStr}${videosStr}`;
    };

    const totalItems = MOCK_LECTURES.reduce((sum, s) => sum + s.items.length, 0);
    const totalVideos = MOCK_LECTURES.reduce((sum, s) => sum + s.items.filter(i => i.type === "video").length, 0);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] flex items-center justify-center text-slate-500 font-medium animate-pulse text-sm">
                {t("loadingCourseDetail") || "Đang tải chi tiết khóa học..."}
            </div>
        );
    }
    
    if (!course) {
        return (
            <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] flex items-center justify-center text-slate-500 font-medium text-sm">
                {t("courseNotFound") || "Không tìm thấy khóa học phù hợp trong hệ thống."}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50/50 dark:bg-[#0f172a] py-8 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-200">
            <div className="max-w-7xl mx-auto">

                {/* Breadcrumb điều hướng */}
                <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mb-5 font-medium select-none">
                    <button onClick={() => navigate("/")} className="flex items-center gap-1 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">
                        <Home size={13} /> {t("breadcrumbHome") || "Trang chủ"}
                    </button>
                    <ChevronRight size={13} className="text-slate-300 dark:text-slate-700" />
                    <span className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer">{t("breadcrumbCourses") || "Khóa học"}</span>
                    <ChevronRight size={13} className="text-slate-300 dark:text-slate-700" />
                    <span className="text-slate-800 dark:text-slate-300 truncate max-w-[200px] font-semibold">{course.title}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

                    {/* CỘT TRÁI: Video giới thiệu, mô tả, nội dung bài giảng */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* Thẻ Header thông tin chính và Video ngang hàng */}
                        <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                            
                            {/* Chi tiết văn bản */}
                            <div className="md:col-span-3 space-y-4">
                                <div>
                                    <span className="inline-block text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-1 rounded-md mb-2 border border-blue-100 dark:border-blue-900/30 tracking-wider uppercase">
                                        {t("courseDetailTag") || "Chi tiết khóa học"}
                                    </span>
                                    <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug break-words">
                                        {course.title}
                                    </h1>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
                                    <div className="flex items-center gap-1 text-amber-500 font-bold">
                                        <Star size={14} fill="currentColor" />
                                        <span>4.8</span>
                                        <span className="text-slate-400 dark:text-slate-500 font-normal">
                                            ({t("reviewsCount")?.replace("{count}", 126) || "126 đánh giá"})
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                                        <Users size={14} className="text-slate-400 dark:text-slate-500" />
                                        <span>{t("studentsCount")?.replace("{count}", 532) || "532 học viên"}</span>
                                    </div>
                                    <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                                        <Signal size={14} className="text-slate-400 dark:text-slate-500" />
                                        <span>{t("levelBasic") || "Cơ bản"}</span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-3">
                                    <div className="flex items-center gap-1.5">
                                        <User size={15} className="text-slate-400 dark:text-slate-500" />
                                        <span>{t("instructorLabel") || "Giảng viên:"} <strong className="text-slate-700 dark:text-slate-300 font-semibold">{course.teacherName || "—"}</strong></span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <BookOpen size={15} className="text-slate-400 dark:text-slate-500" />
                                        <span>{t("classCodeLabel") || "Mã số lớp:"} <strong className="text-slate-700 dark:text-slate-300 font-semibold select-all">{course.id}</strong></span>
                                    </div>
                                </div>
                            </div>

                            {/* Khung Trailer Video phía bên phải */}
                            <div className="md:col-span-2 w-full">
                                {course.videoUrl ? (
                                    <div className="overflow-hidden rounded-xl bg-black border border-slate-200/60 dark:border-slate-800 shadow-sm aspect-video">
                                        <video controls className="w-full h-full object-contain focus:outline-hidden">
                                            <source src={course.videoUrl} type="video/mp4" />
                                            {t("videoNotSupported") || "Trình duyệt không hỗ trợ phát video."}
                                        </video>
                                    </div>
                                ) : (
                                    <div className="overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-900 border border-dashed border-slate-200 dark:border-slate-800 aspect-video flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 p-4 text-center select-none">
                                        <PlayCircle size={24} className="text-slate-300 dark:text-slate-700 mb-1" />
                                        <span className="text-[11px] font-semibold">{t("noVideoTrailer") || "Chưa cập nhật video giới thiệu"}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Thẻ Mô tả chi tiết */}
                        <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs">
                            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                                <span className="w-1.5 h-4 bg-blue-600 rounded-full inline-block"></span>
                                {t("courseDescriptionTitle") || "Mô tả khóa học"}
                            </h2>
                            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-line bg-slate-50/50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/60">
                                {course.description || t("noDescriptionAvailable") || "Chưa có mô tả chi tiết cho khóa học này."}
                            </p>
                        </div>

                        {/* Thẻ Danh sách Chương trình học đính kèm bài học */}
                        <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs">
                            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <span className="w-1.5 h-4 bg-blue-600 rounded-full inline-block"></span>
                                    {t("curriculumTitle") || "Nội dung chương trình học"}
                                </h2>
                                <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                                    {t("curriculumSummary")
                                        ?.replace("{chapters}", MOCK_LECTURES.length)
                                        ?.replace("{lessons}", totalItems)
                                        ?.replace("{videos}", totalVideos) 
                                        || `${MOCK_LECTURES.length} chương • ${totalItems} bài • ${totalVideos} video`}
                                </span>
                            </div>

                            <div className="space-y-3">
                                {MOCK_LECTURES.map((section, sIdx) => (
                                    <div key={section.id} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs">
                                        <button
                                            type="button"
                                            onClick={() => toggleSection(sIdx)}
                                            className="w-full bg-slate-50/70 dark:bg-slate-900/40 p-4 flex items-center justify-between cursor-pointer select-none hover:bg-slate-100/50 dark:hover:bg-slate-900/80 transition-colors text-left focus:outline-hidden"
                                        >
                                            <div>
                                                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm block">{section.sectionTitle}</span>
                                                <span className="text-xs text-slate-400 dark:text-slate-500 mt-0.5 block">{getSectionSummary(section.items)}</span>
                                            </div>
                                            {expandedSections[sIdx] ? <ChevronUp size={16} className="text-slate-500 dark:text-slate-400 shrink-0" /> : <ChevronDown size={16} className="text-slate-500 dark:text-slate-400 shrink-0" />}
                                        </button>

                                        {expandedSections[sIdx] && (
                                            <div className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-[#151f32] animate-in fade-in duration-150">
                                                {section.items.map((item) => (
                                                    <div
                                                        key={item.id}
                                                        className="p-3.5 px-5 flex items-center justify-between text-sm transition-colors hover:bg-slate-50/30 dark:hover:bg-slate-900/20"
                                                    >
                                                        <div className="flex items-center gap-3 min-w-0">
                                                            <ItemIcon type={item.type} />
                                                            <span className="text-slate-700 dark:text-slate-300 font-medium truncate">{item.title}</span>
                                                        </div>
                                                        <div className="flex items-center gap-3 shrink-0 ml-4 select-none">
                                                            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{item.duration}</span>
                                                            {item.isPreview ? (
                                                                <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/20 px-1.5 py-0.5 rounded tracking-wide uppercase">
                                                                    {t("lecturePreviewTag") || "Học thử"}
                                                                </span>
                                                            ) : (
                                                                <Lock size={13} className="text-slate-300 dark:text-slate-600" />
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* CỘT PHẢI: Sidebar Đăng ký / Nhận diện thông số nhanh */}
                    <div className="w-full space-y-6 lg:sticky lg:top-24">
                        <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
                            
                            {/* Khối Ảnh thu nhỏ */}
                            <div className="overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 aspect-video relative group select-none">
                                {course.thumbnailUrl ? (
                                    <img
                                        src={course.thumbnailUrl}
                                        alt={course.title}
                                        className="w-full h-full object-contain group-hover:scale-102 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-xs text-slate-400 dark:text-slate-500 font-semibold">
                                        {t("noPreviewImage") || "Không có ảnh xem trước"}
                                    </div>
                                )}
                            </div>

                            {/* Tóm tắt nhanh thông số khóa */}
                            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50/60 dark:bg-slate-900/40 rounded-lg px-3 py-2 border border-slate-100 dark:border-slate-800/60 font-medium select-none">
                                <div className="flex items-center gap-1.5">
                                    <Clock size={14} className="text-slate-400 dark:text-slate-500" />
                                    <span>~2 {t("hoursContentLabel") || "giờ nội dung"}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <BookOpen size={14} className="text-slate-400 dark:text-slate-500" />
                                    <span>{t("lessonsCount")?.replace("{count}", totalItems) || `${totalItems} bài học`}</span>
                                </div>
                            </div>

                            {/* Cấu hình học phí */}
                            <div className="pt-1 select-none">
                                <span className="block text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                                    {t("tuitionFeeLabel") || "Học phí"}
                                </span>
                                <div className="text-xl font-semibold text-rose-600 dark:text-rose-400 mt-1 flex items-center gap-0.5">
                                    {course.price ? (
                                        <>
                                            <span className="font-semibold text-2xl">
                                                {Number(course.price).toLocaleString(currentLanguage === "vi" ? "vi-VN" : "en-US")}
                                            </span>
                                            <span className="text-sm font-medium ml-0.5">
                                                {currentLanguage === "vi" ? "đ" : "$"}
                                            </span>
                                        </>
                                    ) : (
                                        <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/20 px-3 py-0.5 text-sm rounded-lg uppercase tracking-wider">
                                            {t("feeFree") || "Miễn phí"}
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Nút đăng ký lớp học */}
                            <button
                                onClick={handleRegister}
                                disabled={registering}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 dark:bg-blue-600 dark:hover:bg-blue-500 dark:disabled:bg-blue-500/50 disabled:cursor-not-allowed text-white py-3 rounded-xl font-bold text-sm transition-all shadow-xs shadow-blue-500/10 active:scale-[0.98] cursor-pointer"
                            >
                                {registering ? (t("processing") || "Đang xử lý...") : (t("enrollCourseSubmitBtn") || "Đăng ký khóa học ngay")}
                            </button>

                            <p className="text-slate-400 dark:text-slate-500 text-center text-[10px] font-medium select-none">
                                {t("lifetimeAccessInfo") || "Truy cập trọn đời • Học mọi lúc, mọi nơi"}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CourseDetail;