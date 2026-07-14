import { useState, useEffect } from "react";
import { CourseApi } from "../api/courseApi"; 
import {UserApi} from "../api/userApi";
import {OrganizationCourseApi} from "../api/organizationApi";
import { FileApi } from "../api/fileApi"; // Thêm import FileApi để xử lý URL media
import CourseStatistics from "../component/course/CourseStatistics";
import CourseToolbar from "../component/course/CourseToolbar";
import CourseTable from "../component/course/CourseTable";
import CreateCourseModal from "../component/course/CreateCourseModal";
import CourseDetailModal from "../component/course/CourseDetailModal";
import EditCourseModal from "../component/course/EditCourseModal";
import DeleteCourseModal from "../component/course/DeleteCourseModal";
import { useAuth } from "../context/AuthContext";

function CourseDashboard() {
    const { user, loading: authLoading } = useAuth();
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState("");
    const [keyword, setKeyword] = useState("");
    const [page, setPage] = useState(1);
    const [refreshKey, setRefreshKey] = useState(0); 

    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0
    });

    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    const userId = user?.id || localStorage.getItem("userId") || "";

    // Hàm helper dùng chung giải quyết vấn đề không load được ảnh/video
    const getMediaUrl = async (fileName) => {
        if (!fileName) return null;
        try {
            const res = await FileApi.getPublicFileUrl(fileName);
            // Xử lý linh hoạt mọi cấu trúc dữ liệu trả về từ axios client
            return typeof res.data === 'string' ? res.data : (res.data?.data || res.data);
        } catch (error) {
            console.error(`Lỗi lấy url cho file ${fileName}:`, error);
            return null;
        }
    };

    // LOGIC LOAD DỮ LIỆU DANH SÁCH BẢNG
    const loadCourses = async () => {
            // 1. Chờ auth load xong và user tồn tại
            if (authLoading || !user) return;
    
            try {
                setLoading(true);
                let response;
                
                // 2. Chuẩn hóa roles thành mảng để kiểm tra (đề phòng trường hợp API trả về mảng hoặc chuỗi)
                const roles = Array.isArray(user?.roleName) ? user.roleName : [user?.roleName];
                
                // 3. Kiểm tra role bằng cách dùng .includes()
                const isSuperAdmin = roles.includes("ROLE_SUPER_ADMIN") || roles.includes("SUPER_ADMIN");
                const isAdmin = roles.includes("ROLE_ADMIN") || roles.includes("ADMIN");
                const isInstructor = roles.includes("ROLE_INSTRUCTOR") || roles.includes("INSTRUCTOR");
    
                if (isSuperAdmin) {
                    // SUPER_ADMIN lấy toàn bộ khóa học hệ thống (Sử dụng keyword thay vì chuỗi rỗng)
                    response = await CourseApi.getAll(keyword, page, paging.size);
                } else if (isAdmin) {
                    // Kiểm tra organizationId từ profile
                    const profileRes = await UserApi.getMyProfile(); 
                    const orgId = profileRes?.data?.organizationId || profileRes?.organizationId;
                    if (!orgId) {
                        throw new Error("Tài khoản ADMIN này chưa được gán tổ chức.");
                    }
                    // Lấy khóa học của tổ chức cụ thể
                    response = await OrganizationCourseApi.getOrgCourse(orgId, keyword, page, paging.size);
                } else if (isInstructor) {
                    // INSTRUCTOR lấy các khóa học do chính mình dạy theo userId
                    const teacherId = user.id || localStorage.getItem("userId");
                    response = await CourseApi.getByTeacherId(teacherId, keyword, page, paging.size); 
                } else {
                    throw new Error("Không có quyền truy cập danh sách khóa học.");
                }
                
                // 4. Bóc tách và đổ dữ liệu vào state giống hệt UserDashboard
                const responseData = response?.data || response;
                
                setCourses(responseData.items || responseData.data?.items || []);
                setPaging({
                    page: responseData.page || 1,
                    size: responseData.size || paging.size,
                    totalPages: responseData.totalPages || 1,
                    totalElements: responseData.totalElements || 0
                });
            } catch (error) {
                console.error("Lỗi tải danh sách khóa học theo quyền:", error);
                alert(error.message || "Không thể tải danh sách khóa học.");
                setCourses([]);
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        if (!authLoading) {
            loadCourses();
        }
    }, [page, keyword, authLoading, refreshKey]);

    // Các hàm xử lý sự kiện (Handlers)
    const handleSearch = () => {
        setPage(1);
        setKeyword(search);
    };

    const handleDetail = async (course) => {
        try {
            setLoading(true);
            const response = await CourseApi.getById(course.id);
            const courseData = response.data || response;

            // Xử lý nạp URL public cho media trước khi đưa vào modal detail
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
            alert("Không thể tải thông tin chi tiết khóa học.");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = async (course) => {
        try {
            setLoading(true);
            const response = await CourseApi.getById(course.id);
            const courseData = response.data || response;

            // Xử lý nạp URL public cho media trước khi đưa vào modal edit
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
            alert("Không lấy được dữ liệu khóa học.");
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
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý khóa học</h1>
                        <p className="text-gray-500 text-sm mt-1">Tạo, chỉnh sửa và quản lý khóa học trong hệ thống.</p>
                    </div>
                    <button
                        onClick={() => setCreateOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition shadow-sm"
                    >
                        + Tạo khóa học
                    </button>
                </div>

                {/* Statistics */}
                <div className="mb-6">
                    <CourseStatistics 
                        totalCourses={paging.totalElements}
                    />
                </div>

                {/* Toolbar */}
                <div className="mb-6">
                    <CourseToolbar
                        search={search}
                        setSearch={setSearch}
                        onSearch={handleSearch}
                    />
                </div>

                {/* Table */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <CourseTable
                        key={refreshKey}
                        courses={courses}
                        loading={loading}
                        paging={paging}
                        onView={handleDetail}
                        onEdit={handleEdit}
                        onDelete={handleDeleteClick}
                        onPageChange={setPage}
                    />
                </div>
            </div>

            {/* Modals sử dụng các handler đã nạp sẵn URL media */}
            <CourseDetailModal 
                open={detailOpen} 
                course={selectedCourse} 
                onClose={() => {setDetailOpen(false); setSelectedCourse(null);}} 
            />
            <CreateCourseModal 
                open={createOpen} 
                onClose={() => setCreateOpen(false)} 
                onSuccess={handleRefresh} 
                userId={userId} 
            />
            <EditCourseModal 
                open={editOpen} 
                course={selectedCourse} 
                onClose={() => {setEditOpen(false); setSelectedCourse(null);}} 
                onSuccess={handleRefresh} 
            />
            <DeleteCourseModal 
                open={deleteOpen} 
                course={selectedCourse} 
                onClose={() => {setDeleteOpen(false); setSelectedCourse(null);}} 
                onSuccess={handleRefresh} 
            />
        </div>
    );
}

export default CourseDashboard;