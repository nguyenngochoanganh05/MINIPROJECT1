import { useState, useEffect } from "react";
import { CourseApi } from "../api/courseApi"; 
import { UserApi } from "../api/userApi";
import { OrganizationCourseApi } from "../api/organizationApi";
import { FileApi } from "../api/fileApi"; 
import CourseStatistics from "../component/course/CourseStatistics";
import CourseToolbar from "../component/course/CourseToolbar";
import CourseTable from "../component/course/CourseTable";
import CreateCourseModal from "../component/course/CreateCourseModal";
import CourseDetailModal from "../component/course/CourseDetailModal";
import EditCourseModal from "../component/course/EditCourseModal";
import DeleteCourseModal from "../component/course/DeleteCourseModal";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext"; 

function CourseDashboard() {
    const { user, loading: authLoading } = useAuth();
    const { t } = useLanguage(); 
    
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [keyword, setKeyword] = useState("");
    const [page, setPage] = useState(1);
    const [refreshKey, setRefreshKey] = useState(0); 
    
    const [statusFilter, setStatusFilter] = useState(""); 
    const [sortCriteria, setSortCriteria] = useState(["id,desc"]); 

    const [paging, setPaging] = useState({
        page: 1,
        size: 5,
        totalPages: 1,
        totalElements: 0
    });

    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const userId = user?.id || localStorage.getItem("userId") || "";

    const getMediaUrl = async (fileName) => {
        if (!fileName) return null;
        try {
            const res = await FileApi.getPublicFileUrl(fileName);
            return typeof res.data === 'string' ? res.data : (res.data?.data || res.data);
        } catch (error) {
            console.error(`Lỗi lấy url cho file ${fileName}:`, error);
            return null;
        }
    };

    const loadCourses = async () => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (authLoading || !user || !token) return;

        try {
            setLoading(true);
            let response;
            
            const roles = Array.isArray(user?.roleName) ? user.roleName : [user?.roleName];
            const isSuperAdmin = roles.includes("ROLE_SUPER_ADMIN") || roles.includes("SUPER_ADMIN");
            const isAdmin = roles.includes("ROLE_ADMIN") || roles.includes("ADMIN");
            const isInstructor = roles.includes("ROLE_INSTRUCTOR") || roles.includes("INSTRUCTOR");

            const commonParams = {
                title: keyword,
                status: statusFilter || null,
                sort: sortCriteria, 
                page: page,
                size: paging.size
            };

            if (isSuperAdmin) {
                response = await CourseApi.getAll(commonParams);
            } else if (isAdmin) {
                const profileRes = await UserApi.getMyProfile(); 
                const orgId = profileRes?.data?.organizationId || profileRes?.organizationId;
                if (!orgId) {
                    throw new Error(t("errorNoOrgAssign") || "Tài khoản ADMIN này chưa được gán tổ chức.");
                }
                response = await OrganizationCourseApi.getOrgCourse({
                    ...commonParams,
                    organizationId: orgId
                });
            } else if (isInstructor) {
                const teacherId = user.id || localStorage.getItem("userId");
                response = await CourseApi.getByTeacherId({
                    ...commonParams,
                    teacherId: teacherId
                });
            } else {
                throw new Error(t("errorNoPermission") || "Không có quyền truy cập danh sách khóa học.");
            }
            
            const responseData = response?.data || response;
            const allItems = responseData.items || responseData.data?.items || [];
            
            setCourses(allItems);
            setPaging({
                page: responseData.page || 1,
                size: responseData.size || 5,
                totalPages: responseData.totalPages || 1,
                totalElements: responseData.totalElements || 0
            });
        } catch (error) {
            console.error("Lỗi tải danh sách khóa học theo quyền:", error);
            if (error.response?.status !== 401) {
                alert(error.message || t("errorLoadCourses"));
            }
            setCourses([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token") || localStorage.getItem("accessToken");
        if (!authLoading && user && token) {
            loadCourses();
        }
    }, [page, keyword, authLoading, user, refreshKey, statusFilter, sortCriteria]);

    const handleSearch = () => {
        setPage(1);
        setKeyword(search);
    };

    const handleDetail = async (course) => {
        try {
            setLoading(true);
            const response = await CourseApi.getById(course.id);
            const courseData = response.data || response;

            const thumbUrl = await getMediaUrl(courseData.thumbnail);
            const videoUrl = await getMediaUrl(courseData.video);

            setSelectedCourse({
                ...courseData,
                thumbnailUrl: thumbUrl,
                videoUrl: videoUrl
            });
            setDetailOpen(true);
        } catch (error) {
            console.error("Lỗi khi tải chi tiết khóa học:", error);
            alert(t("errorLoadDetail"));
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = async (course) => {
        try {
            setLoading(true);
            const response = await CourseApi.getById(course.id);
            const courseData = response.data || response;

            const thumbUrl = await getMediaUrl(courseData.thumbnail);
            const videoUrl = await getMediaUrl(courseData.video);

            setSelectedCourse({
                ...courseData,
                thumbnailUrl: thumbUrl,
                videoUrl: videoUrl
            });
            setEditOpen(true);
        } catch (error) {
            console.error("Lỗi khi lấy dữ liệu chỉnh sửa:", error);
            alert(t("errorLoadEditData"));
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteClick = (course) => {
        setSelectedCourse(course);
        setDeleteOpen(true);
    };

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        /* 🌟 Thay đổi màu nền tối tổng thể đồng bộ với app */
        <div className="min-h-screen bg-gray-50/50 dark:bg-[#0f172a] transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("courseManagement")}
                        </h1>
                        <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">
                            {t("courseManagementSub")}
                        </p>
                    </div>

                    {/* 🌟 Tinh chỉnh 1: Fix lỗi bo tròn lố pill-shape -> Đổi thành rounded-xl đồng bộ UI, 
                           sử dụng mã màu hover, active và shadow chuẩn tinh tế hơn */}
                    <button
                        onClick={() => setCreateOpen(true)}
                        className="self-start md:self-auto bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer"
                    >
                        + {t("createCourseTitle")}
                    </button>
                </div>

                {/* Statistics Widget */}
                <div className="mb-8">
                    <CourseStatistics totalCourses={paging.totalElements} />
                </div>

                {/* Toolbar (Search & Filters) */}
                <div className="mb-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                    <div className="flex-1">
                        <CourseToolbar
                            search={search}
                            setSearch={setSearch}
                            onSearch={handleSearch}
                        />
                    </div>
                    
                    {/* BỘ LỌC ĐỘNG THEO TRẠNG THÁI */}
                    <div className="flex gap-3 items-center">
                        {/* 🌟 Tinh chỉnh 4: Giữ dropdown All Statuses ổn định nhưng đổi sang dark:bg-[#151f32] & dark:border-slate-800 
                               để đồng nhất màu sắc bảng điều khiển của hệ thống */}
                        <select
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
                            className="border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#151f32] text-gray-700 dark:text-slate-200 rounded-xl px-4 py-2.5 text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer transition-all"
                        >
                            <option value="">{t("statusAll") || "Tất cả trạng thái"}</option>
                            <option value="DRAFT">{t("statusDraft") || "Bản nháp"}</option>
                            <option value="PUBLISHED">{t("statusPublished") || "Đã xuất bản"}</option>
                            <option value="REJECTED">{t("statusRejected") || "Đã bị từ chối"}</option>
                        </select>
                    </div>
                </div>

                {/* Content Table Area */}
                {/* 🌟 Tinh chỉnh 4.2: Đổi nền bao quanh bảng dữ liệu sang màu dark:bg-[#151f32] mượt mà */}
                <div className="bg-white dark:bg-[#151f32] rounded-2xl shadow-sm border border-gray-200/80 dark:border-slate-800 overflow-hidden transition-all">
                    <CourseTable
                        key={refreshKey}
                        courses={courses}
                        loading={loading}
                        paging={paging}
                        onView={handleDetail}
                        onEdit={handleEdit}
                        onDelete={handleDeleteClick}
                        onPageChange={setPage}
                        sortCriteria={sortCriteria}
                        onSortChange={setSortCriteria}
                    />
                </div>
            </div>

            {/* Modals */}
            <CourseDetailModal open={detailOpen} course={selectedCourse} onClose={() => {setDetailOpen(false); setSelectedCourse(null);}} />
            <CreateCourseModal open={createOpen} onClose={() => setCreateOpen(false)} onSuccess={handleRefresh} userId={userId} />
            <EditCourseModal open={editOpen} course={selectedCourse} onClose={() => {setEditOpen(false); setSelectedCourse(null);}} onSuccess={handleRefresh} />
            <DeleteCourseModal open={deleteOpen} course={selectedCourse} onClose={() => {setDeleteOpen(false); setSelectedCourse(null);}} onSuccess={handleRefresh} />
        </div>
    );
}

export default CourseDashboard;