import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    OrganizationApi,
    OrganizationCourseApi,
} from "../api/organizationApi";
import { CourseApi } from "../api/courseApi"; 
import { FileApi } from "../api/fileApi";
import Pagination from "../component/common/Pagination";
import StatusBadge from "../component/common/StatusBadge"; 
import CourseDetailModal from "../component/course/CourseDetailModal"; 
import { useLanguage } from "../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật đa ngôn ngữ
import { Eye, ExternalLink, Trash2, ArrowUp, ArrowDown, ArrowUpDown, ArrowLeft, Users } from "lucide-react"; 

function OrganizationCourseDashboard() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    
    const [organization, setOrganization] = useState(null);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [search, setSearch] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [statusFilter, setStatusFilter] = useState(""); 
    const [sortCriteria, setSortCriteria] = useState(["id,desc"]); 
    
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 5,
        totalPages: 1,
        totalElements: 0,
    });

    const [selectedCourse, setSelectedCourse] = useState(null);
    const [detailOpen, setDetailOpen] = useState(false);

    // Bọc logic load vào useCallback để tối ưu dependency array
    const loadCourses = useCallback(async () => {
        try {
            setLoading(true);
            const orgRes = await OrganizationApi.findById(id);
            setOrganization(orgRes.data);

            const apiParams = {
                organizationId: Number(id), 
                title: searchKeyword,      
                status: statusFilter || null,
                sort: sortCriteria, 
                page: page,
                size: 5
            };

            const response = await OrganizationCourseApi.getOrgCourse(apiParams);
            const responseData = response?.data || response;
            const items = responseData.items || responseData.data?.items || [];

            setCourses(items);
            
            setPaging({
                page: responseData.page || 1,
                size: responseData.size || 5,
                totalPages: responseData.totalPages || 1,
                totalElements: responseData.totalElements || 0,
            });
        } catch (err) {
            console.error(err);
            alert(t("loadCoursesError") || "Không thể tải danh sách khóa học.");
        } finally {
            setLoading(false);
        }
    }, [id, page, searchKeyword, statusFilter, sortCriteria, t]);

    useEffect(() => {
        if (id) {
            loadCourses();
        }
    }, [loadCourses, id]);

    const handleSearch = () => {
        setPage(1);
        setSearchKeyword(search);
    };

    const handleHeaderClick = (field) => {
        const currentSort = sortCriteria.find(s => s.startsWith(field));
        if (!currentSort) {
            setSortCriteria([`${field},desc`]);
        } else {
            const direction = currentSort.split(",")[1];
            if (direction === "desc") {
                setSortCriteria([`${field},asc`]);
            } else if (direction === "asc") {
                setSortCriteria(["id,desc"]);
            }
        }
        setPage(1);
    };

    const renderSortIcon = (field) => {
        const currentSort = sortCriteria.find(s => s.startsWith(field));
        if (!currentSort) {
            return <ArrowUpDown size={14} className="text-gray-300 dark:text-slate-600 opacity-40 group-hover:opacity-100 ml-1.5 transition-opacity inline shrink-0" />;
        }
        return currentSort.split(",")[1] === "desc"
            ? <ArrowDown size={14} className="text-blue-600 dark:text-blue-400 font-bold ml-1.5 inline shrink-0" />
            : <ArrowUp size={14} className="text-blue-600 dark:text-blue-400 font-bold ml-1.5 inline shrink-0" />;
    };

    const getMediaUrl = async (fileKey) => {
        if (!fileKey) return null;
        try {
            const res = await FileApi.getPublicFileUrl(fileKey);
            return res.data?.data || res.data || res;
        } catch (err) {
            console.error("Lỗi phân giải media url cho key: " + fileKey, err);
            return null;
        }
    };

    const handleDetail = async (course) => {
        try {
            setLoading(true);
            const response = await CourseApi.getById(course.id);
            const courseData = response.data || response;

            const thumbUrl = await getMediaUrl(courseData.thumbnail);
            const videoUrl = await getMediaUrl(courseData.video);

            setSelectedCourse({
                ...(courseData.data || courseData), 
                thumbnailUrl: thumbUrl,
                videoUrl: videoUrl
            });
            setDetailOpen(true);
        } catch (error) {
            console.error("Lỗi khi tải chi tiết khóa học:", error);
            alert(t("loadCourseDetailError") || "Không thể tải thông tin chi tiết khóa học.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (courseId) => {
        if (!window.confirm(t("confirmDeleteCourseFromOrg") || "Xóa khóa học khỏi tổ chức?")) return;
        try {
            await OrganizationCourseApi.deleteCourse(courseId);
            loadCourses();
        } catch (err) {
            console.error(err);
            alert(t("deleteCourseFailed") || "Không thể xóa khóa học.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-[#0f172a] transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-6 py-10">
                
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("organizationCourses") || "Khóa học của tổ chức"}
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 font-medium bg-slate-100 dark:bg-[#151f32] inline-block px-2.5 py-1 rounded-xl border border-slate-200/60 dark:border-slate-800/60 transition-colors duration-200">
                            {organization?.name || t("loading") || "Đang tải..."}
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="inline-flex items-center gap-2 bg-white dark:bg-[#151f32] border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-xl font-semibold text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-[#0f172a]/60 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm active:scale-98 cursor-pointer transition-all"
                    >
                        <ArrowLeft size={16} /> {t("back") || "Quay lại"}
                    </button>
                </div>

                {/* Filter Toolbar Area */}
                <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200/80 dark:border-slate-800/60 p-4 mb-6 shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between transition-colors duration-200">
                    <div className="flex gap-3 flex-1">
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
                            placeholder={t("searchCoursePlaceholder") || "Tìm kiếm khóa học theo tên..."}
                            className="flex-1 border border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0f172a] transition"
                        />
                        <button
                            onClick={handleSearch}
                            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10 active:scale-95 cursor-pointer"
                        >
                            {t("searchButton") || "Tìm kiếm"}
                        </button>
                    </div>
                    
                    <div className="min-w-[180px]">
                        <select
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-700 dark:text-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
                        >
                            <option value="">{t("statusAll") || "Tất cả trạng thái"}</option>
                            <option value="DRAFT">{t("statusDraft") || "Bản nháp"}</option>                            <option value="PUBLISHED">{t("statusPublished") || "Đã xuất bản"}</option>
                            <option value="REJECTED">{t("statusRejected") || "Bị từ chối"}</option>
                        </select>
                    </div>
                </div>

                {/* Table Area */}
                <div className="bg-white dark:bg-[#151f32] rounded-2xl shadow-sm overflow-hidden border border-slate-200/90 dark:border-slate-800/80 transition-colors duration-200">
                    <div className="w-full overflow-x-auto">
                        <table className="w-full border-collapse table-fixed min-w-[1000px]">
                            <thead className="bg-slate-50/70 dark:bg-[#0f172a]/40 border-b border-slate-200 dark:border-slate-800">
                                <tr className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider select-none">
                                    <th 
                                        onClick={() => handleHeaderClick("title")}
                                        className="p-4 px-6 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group text-left"
                                    >
                                        <div className="flex items-center">
                                            {t("courseName") || "Tên khóa học"} {renderSortIcon("title")}
                                        </div>
                                    </th>
                                    <th className="p-4 px-6 text-left w-[240px]">{t("instructor") || "Giảng viên"}</th>
                                    <th className="p-4 px-6 text-center w-[160px]">{t("status") || "Trạng thái"}</th>
                                    <th 
                                        onClick={() => handleHeaderClick("price")}
                                        className="p-4 px-6 text-center cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group w-[160px]"
                                    >
                                        <div className="flex items-center justify-center">
                                            {t("price") || "Giá"} {renderSortIcon("price")}
                                        </div>
                                    </th>
                                    <th className="p-4 px-6 text-center w-[130px]">{t("students") || "Học viên"}</th>
                                    <th className="p-4 px-6 text-center w-[160px]">{t("actions") || "Thao tác"}</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-slate-600 dark:text-slate-300 divide-y divide-slate-150 dark:divide-slate-800">
                                {loading ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-16 text-slate-400 font-medium bg-white dark:bg-[#151f32]">
                                            <div className="inline-block animate-pulse text-slate-500 dark:text-slate-400">
                                                {t("loading") || "Đang tải danh sách..."}
                                            </div>
                                        </td>
                                    </tr>
                                ) : courses.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center py-16 text-slate-400 dark:text-slate-500 font-medium bg-white dark:bg-[#151f32]">
                                            {t("noCoursesFound") || "Không tìm thấy khóa học nào phù hợp."}
                                        </td>
                                    </tr>
                                ) : (
                                    courses.map((course) => (
                                        <tr key={course.id} className="hover:bg-slate-50/40 dark:hover:bg-[#0f172a]/20 transition-colors">
                                            <td className="p-4 px-6 font-semibold text-slate-900 dark:text-slate-100 truncate">
                                                {course.title}
                                            </td>
                                            <td className="p-4 px-6 text-slate-600 dark:text-slate-200 font-medium truncate">
                                                {course.teacherName || "—"}
                                            </td>
                                            <td className="p-4 px-6 text-center">
                                                <StatusBadge status={course.courseStatus} />
                                            </td>
                                            <td className="p-4 px-6 text-center font-bold text-slate-700 dark:text-slate-200">
                                                {course.price
                                                    ? `${Number(course.price).toLocaleString("vi-VN")} đ`
                                                    : <span className="text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-xl border border-emerald-100 dark:border-emerald-900/60 text-xs">{t("free") || "Miễn phí"}</span>
                                                }
                                            </td>
                                            <td className="p-4 px-6 text-center">
                                                <button
                                                    onClick={() => navigate(`/organization/${id}/courses/${course.id}/users`)}
                                                    className="p-2 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl transition-all inline-flex justify-center cursor-pointer"
                                                    title={t("studentsList") || "Danh sách học viên"}
                                                >
                                                    <Users size={18} />
                                                </button>
                                            </td>
                                            <td className="p-4 px-6">
                                                <div className="flex justify-center items-center gap-1">
                                                    <button
                                                        onClick={() => handleDetail(course)}
                                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-all cursor-pointer"
                                                        title={t("viewDetail") || "Xem thông tin chi tiết"}
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => navigate(`/courses/${course.id}`)}
                                                        className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition-all cursor-pointer"
                                                        title={t("goToCoursePage") || "Đi tới trang khóa học"}
                                                    >
                                                        <ExternalLink size={17} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(course.id)}
                                                        className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-all cursor-pointer"
                                                        title={t("deleteFromOrg") || "Xóa khỏi tổ chức"}
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Footer Pagination Area */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 border-t border-slate-200/60 dark:border-slate-800/80 pt-4 transition-colors duration-200">
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                        {t("total") || "Tổng cộng"}: <span className="text-slate-800 dark:text-slate-200 font-bold bg-slate-100 dark:bg-[#151f32] px-2 py-0.5 rounded-xl border border-slate-200/20 dark:border-slate-800/40">{paging.totalElements}</span> {t("coursesCount") || "khóa học"}
                    </div>
                    <Pagination
                        currentPage={paging.page} 
                        totalPages={paging.totalPages}
                        onPageChange={setPage}
                    />
                </div>
            </div>

            {/* CourseDetailModal */}
            {detailOpen && selectedCourse && (
                <CourseDetailModal
                    open={detailOpen}
                    course={selectedCourse} 
                    onClose={() => {
                        setDetailOpen(false);
                        setSelectedCourse(null);
                    }}
                />
            )}
        </div>
    );
}

export default OrganizationCourseDashboard;