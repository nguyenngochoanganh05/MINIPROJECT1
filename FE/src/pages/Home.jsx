import { useEffect, useState, useCallback } from "react";
import { CourseApi } from "../api/courseApi"; 
import { Link } from "react-router-dom";
import { FileApi } from "../api/fileApi"; 
import Loading from "../component/common/Loading";
import EmptyState from "../component/common/EmptyState";
import Pagination from "../component/common/Pagination";
import { FiFilter, FiRefreshCw } from "react-icons/fi";
import { useLanguage } from "../context/LanguageContext"; // 🌟 Thay đổi đường dẫn này cho đúng với cấu trúc của bạn

function Home() {
    const { t } = useLanguage(); // 🌟 Hook dịch thuật ngữ nghĩa hệ thống
    const [courses, setCourses] = useState([]);
    const [page, setPage] = useState(1);
    const [size] = useState(9); // Lưới 3 cột (3x3) cân đối

    const [totalPages, setTotalPages] = useState(1);
    const [totalElements, setTotalElements] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // BỘ LỌC VÀ SẮP XẾP
    const [teacherId, setTeacherId] = useState("");
    const [organizationId, setOrganizationId] = useState("");
    const [createdFrom, setCreatedFrom] = useState("");
    const [createdTo, setCreatedTo] = useState("");
    const [sortCriteria, setSortCriteria] = useState("id,desc"); // Mặc định mới nhất

    const fetchCourses = useCallback(async () => {
        setIsLoading(true);
        try {
            const fromDateStr = createdFrom ? `${createdFrom}T00:00:00` : null;
            const toDateStr = createdTo ? `${createdTo}T23:59:59` : null;

            const apiParams = {
                title: searchKeyword,
                teacherId: teacherId ? Number(teacherId) : null,
                organizationId: organizationId ? Number(organizationId) : null,
                createdFrom: fromDateStr,
                createdTo: toDateStr,
                sort: sortCriteria ? [sortCriteria] : [],
                page: page,
                size: size
            };

            const response = await CourseApi.getPublic(apiParams);
            
            const responseData = response?.data || response;
            const items = responseData.items || responseData.data?.items || [];

            const coursesWithUrls = await Promise.all(
                items.map(async (course) => {
                    let thumbnailUrl = null;
                    let videoUrl = null;
                    try {
                        if (course.thumbnail) {
                            const res = await FileApi.getPublicFileUrl(course.thumbnail);
                            thumbnailUrl = res.data?.data || res.data;
                        }
                        if (course.video) {
                            const res = await FileApi.getPublicFileUrl(course.video);
                            videoUrl = res.data?.data || res.data;
                        }
                    } catch (err) {
                        console.error("Lỗi lấy URL cho khóa học " + course.id, err);
                    }
                    return { ...course, thumbnailUrl, videoUrl };
                })
            );
            
            setCourses(coursesWithUrls);
            setTotalPages(responseData.totalPages || 1);
            setTotalElements(responseData.totalElements || 0);
        } catch (error) {
            console.error("Lỗi khi tải danh sách khám phá khóa học:", error);
            setCourses([]);
        } finally {
            setIsLoading(false);
        }
    }, [searchKeyword, page, size, teacherId, organizationId, createdFrom, createdTo, sortCriteria]);

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            setPage(1);
            setSearchKeyword(keyword); 
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [keyword]);

    const handleResetFilters = () => {
        setTeacherId("");
        setOrganizationId("");
        setCreatedFrom("");
        setCreatedTo("");
        setSortCriteria("id,desc");
        setPage(1);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] font-sans transition-colors duration-200">
            {/* --- MAIN CONTENT --- */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Tiêu đề & Thanh tìm kiếm */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("discoverCourses") || "Khám phá khóa học"}
                        </h1>
                        <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                            {t("discoverCoursesSub") || "Nâng cao kỹ năng của bạn với các khóa học chất lượng hàng đầu."}
                        </p>
                    </div>

                    <div className="flex w-full md:w-96 relative">
                        <input
                            type="text"
                            placeholder={t("searchPlaceholder") || "Tìm kiếm khóa học theo tên..."}
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="w-full pl-4 pr-4 py-2.5 bg-white dark:bg-[#151f32] border border-gray-300 dark:border-slate-800 rounded-xl text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all text-sm"
                        />
                    </div>
                </div>

                {/* BỐ CỤC CHIA LÀM 2 PHẦN (GRID COLUMN) */}
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    
                    {/* KHU VỰC 1: BỘ LỌC VÀ SẮP XẾP BÊN TRÁI */}
                    <div className="lg:col-span-1">
                        <div className="bg-white dark:bg-[#151f32] rounded-xl border border-gray-200 dark:border-slate-800/80 p-5 shadow-sm sticky top-6 transition-colors duration-200">
                            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800 pb-4 mb-5">
                                <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2 text-base">
                                    <FiFilter className="text-blue-600 dark:text-blue-400" /> 
                                    {t("courseFilter") || "Bộ lọc khóa học"}
                                </h2>
                                <button
                                    onClick={handleResetFilters}
                                    title={t("resetFilter") || "Đặt lại bộ lọc"}
                                    className="text-xs font-semibold text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors cursor-pointer"
                                >
                                    <FiRefreshCw size={12} /> {t("refresh") || "Làm mới"}
                                </button>
                            </div>

                            {/* Lọc theo Tiêu chí Sắp xếp */}
                            <div className="mb-4">
                                <label className="block text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                    {t("sortBy") || "Sắp xếp theo"}
                                </label>
                                <select
                                    value={sortCriteria}
                                    onChange={(e) => { setSortCriteria(e.target.value); setPage(1); }}
                                    className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 rounded-xl px-3 py-2 text-sm text-gray-700 dark:text-slate-300 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition cursor-pointer"
                                >
                                    <option value="id,desc">{t("sortNewest") || "Mới cập nhật"}</option>
                                    <option value="id,asc">{t("sortOldest") || "Cũ nhất"}</option>
                                    <option value="title,asc">{t("sortAZ") || "Tên khóa học (A-Z)"}</option>
                                    <option value="price,asc">{t("sortPriceAsc") || "Giá tăng dần"}</option>
                                    <option value="price,desc">{t("sortPriceDesc") || "Giá giảm dần"}</option>
                                </select>
                            </div>

                            {/* Lọc theo mã Tổ chức */}
                            <div className="mb-4">
                                <label className="block text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                    {t("organizationIdLabel") || "Mã Tổ chức (ID)"}
                                </label>
                                <input
                                    type="number"
                                    placeholder="Ví dụ: 1"
                                    value={organizationId}
                                    onChange={(e) => { setOrganizationId(e.target.value); setPage(1); }}
                                    className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition placeholder-gray-400 dark:placeholder-slate-600"
                                />
                            </div>

                            {/* Lọc theo mã Giảng viên */}
                            <div className="mb-4">
                                <label className="block text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                    {t("teacherIdLabel") || "Mã Giảng viên (ID)"}
                                </label>
                                <input
                                    type="number"
                                    placeholder="Ví dụ: 2"
                                    value={teacherId}
                                    onChange={(e) => { setTeacherId(e.target.value); setPage(1); }}
                                    className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition placeholder-gray-400 dark:placeholder-slate-600"
                                />
                            </div>

                            {/* Lọc theo Ngày bắt đầu tạo */}
                            <div className="mb-4">
                                <label className="block text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                    {t("createdFromLabel") || "Tạo từ ngày"}
                                </label>
                                <input
                                    type="date"
                                    value={createdFrom}
                                    onChange={(e) => { setCreatedFrom(e.target.value); setPage(1); }}
                                    className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                />
                            </div>

                            {/* Lọc theo Ngày kết thúc tạo */}
                            <div className="mb-2">
                                <label className="block text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                                    {t("createdToLabel") || "Đến ngày"}
                                </label>
                                <input
                                    type="date"
                                    value={createdTo}
                                    onChange={(e) => { setCreatedTo(e.target.value); setPage(1); }}
                                    className="w-full border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-gray-900 dark:text-slate-100 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                />
                            </div>
                        </div>
                    </div>

                    {/* KHU VỰC 2: HỘP DANH SÁCH KHÓA HỌC BÊN PHẢI */}
                    <div className="lg:col-span-3 flex flex-col justify-between min-h-[50vh]">
                        {isLoading ? (
                            <div className="py-20 flex-grow flex items-center justify-center">
                                <Loading />
                            </div>
                        ) : courses.length === 0 ? (
                            <div className="flex-grow">
                                <EmptyState 
                                    title={t("noCoursesFound") || "Không tìm thấy khóa học"} 
                                    description={t("noCoursesFoundDesc") || "Hiện không tìm thấy khóa học nào phù hợp với các tiêu chí bộ lọc đã chọn."} 
                                />
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {courses.map((course) => (
                                        <div
                                            key={course.id}
                                            className="bg-white dark:bg-[#151f32] rounded-xl border border-gray-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-slate-900/50 transition-all duration-300 group flex flex-col h-full"
                                        >
                                            {/* Thumbnail */}
                                            <div className="h-44 relative overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-[#0f172a]/50 shrink-0">
                                                {course.thumbnailUrl ? (
                                                    <img 
                                                        src={course.thumbnailUrl} 
                                                        alt={course.title} 
                                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                                    />
                                                ) : (
                                                    <span className="text-gray-400 dark:text-slate-600 font-bold text-3xl opacity-50 select-none">NO IMAGE</span>
                                                )}
                                            </div>

                                            {/* Card Content */}
                                            <div className="p-5 flex flex-col flex-grow">
                                                <Link to={`/courses/${course.id}`}>
                                                    <h3 className="text-base font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                                                        {course.title}
                                                    </h3>
                                                </Link>
                                                
                                                <div className="flex items-center gap-2 mb-3 mt-2">
                                                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-gray-600 dark:text-slate-300 uppercase">
                                                        {course.teacherName ? course.teacherName.charAt(0) : "T"}
                                                    </div>
                                                    <p className="text-xs text-gray-600 dark:text-slate-400 font-medium">
                                                        {course.teacherName || t("notUpdated") || "Chưa cập nhật"}
                                                    </p>
                                                </div>

                                                <p className="text-gray-500 dark:text-slate-400 text-xs mb-4 line-clamp-3 flex-grow leading-relaxed">
                                                    {course.description || t("noShortDescription") || "Chưa có mô tả ngắn cho khóa học này từ giảng viên."}
                                                </p>

                                                <div className="pt-3 border-t border-gray-100 dark:border-slate-800/80 flex items-center justify-between mt-auto shrink-0">
                                                    <span className="text-base font-bold text-red-600 dark:text-red-400">
                                                        {course.price ? `${Number(course.price).toLocaleString("vi-VN")} đ` : (t("free") || "Miễn phí")}
                                                    </span>
                                                    
                                                    {course.videoUrl && (
                                                        <a
                                                            href={course.videoUrl}
                                                            target="_blank"
                                                            rel="noreferrer"
                                                            className="text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 px-2.5 py-1.5 rounded-xl transition-colors"
                                                        >
                                                            {t("viewIntro") || "Xem Intro"}
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Thanh phân trang */}
                                <div className="mt-10 flex justify-center shrink-0">
                                    <Pagination 
                                        currentPage={page}
                                        totalPages={totalPages}
                                        onPageChange={setPage}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default Home;