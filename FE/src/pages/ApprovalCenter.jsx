import { useEffect, useState, useCallback } from "react";
import { UserCourseApi } from "../api/userCourseApi";
import { CourseApi } from "../api/courseApi"; 
import CourseApprovalDashboard from "../component/course/CourseApprovalDashboard"; 
import Pagination from "../component/common/Pagination";
import { useAuth } from "../context/AuthContext"; 
import { useLanguage } from "../context/LanguageContext"; // 🌟 Import Ngôn ngữ
import { useTheme } from "../context/ThemeContext";       // 🌟 Import Theme
import RejectCourseModal from "../component/course/RejectCourseModal"; // 🌟 Import Modal Reject
import { BookOpen, User, CheckCircle2, XCircle, Search, Layers, ShieldCheck } from "lucide-react";

const COURSE_PAGE_SIZE = 10;
const ENROLL_PAGE_SIZE = 5;

function ApprovalCenter() {
    const { user: currentAdmin } = useAuth(); 
    const { t } = useLanguage(); // Hook dịch thuật
    const { theme } = useTheme();   // Hook kiểm tra theme sáng/tối
    
    const [activeTab, setActiveTab] = useState("courses"); 
    const [loading, setLoading] = useState(false);
    
    /* =========================================================
       STATE TAB 1: PHÊ DUYỆT KHÓA HỌC
       ========================================================= */
    const [courses, setCourses] = useState([]);
    const [coursePage, setCoursePage] = useState(1);
    const [coursePaging, setCoursePaging] = useState({ page: 1, totalPages: 1 });
    const [rejectOpen, setRejectOpen] = useState(false); // Quản lý mở modal từ chối khóa học
    const [selectedCourse, setSelectedCourse] = useState(null); // Lưu khóa học đang chọn để từ chối

    /* =========================================================
       STATE TAB 2: PHÊ DUYỆT ĐƠN ĐĂNG KÝ
       ========================================================= */
    const [pendingEnrollments, setEnrollmentList] = useState([]);
    const [enrollSearch, setEnrollSearch] = useState("");
    const [enrollKeyword, setEnrollKeyword] = useState("");
    const [enrollPage, setEnrollPage] = useState(1);
    const [enrollPaging, setEnrollPaging] = useState({ page: 1, totalPages: 1 });

    const adminId = currentAdmin?.id || localStorage.getItem("userId") || "";

    /* =========================================================
       LOGIC XỬ LÝ - TAB 1: PHÊ DUYỆT KHÓA HỌC
       ========================================================= */
    const loadPendingCourses = useCallback(async () => {
        try {
            setLoading(true);
            const params = {
                page: coursePage,
                size: COURSE_PAGE_SIZE,
                status: "DRAFT" // Lấy các khóa học ở trạng thái chờ duyệt (DRAFT)
            };
            const response = await CourseApi.getAll?.(params) || await CourseApi.getPendingCourses?.(params);
            const resData = response?.data || response;
            
            setCourses(resData.items || resData.data?.items || []);
            setCoursePaging({
                page: resData.page || 1,
                totalPages: resData.totalPages || 1
            });
        } catch (error) {
            console.error("Lỗi tải danh sách khóa học:", error);
        } finally {
            setLoading(false);
        }
    }, [coursePage]);

    const handleApproveCourse = async (course) => {
        if (!window.confirm(`${t("confirmApprovePrefix")} "${course.title}"?`)) return;
        try {
            setLoading(true);
            const statusPayload = {
                senderId: Number(adminId), 
                status: "PUBLISHED",
                reason: "Khóa học được phê duyệt đạt yêu cầu" 
            };
            await CourseApi.updateStatus(course.id, statusPayload);
            alert(t("approveSuccess"));
            loadPendingCourses();
        } catch (err) {
            alert(err.response?.data?.message || t("approveFailed"));
        } finally {
            setLoading(false);
        }
    };

    const handleRejectCourseClick = (course) => {
        setSelectedCourse(course);
        setRejectOpen(true);
    };

    const handleConfirmRejectCourse = async (course, reason) => {
        try {
            setLoading(true);
            const statusPayload = {
                senderId: Number(adminId),
                status: "REJECTED",
                reason: reason.trim()
            };
            await CourseApi.updateStatus(course.id, statusPayload);
            alert(t("rejectSuccess"));
            setRejectOpen(false); 
            setSelectedCourse(null);
            loadPendingCourses();
        } catch (err) {
            alert(err.response?.data?.message || t("rejectFailed"));
        } finally {
            setLoading(false);
        }
    };

    /* =========================================================
       LOGIC XỬ LÝ - TAB 2: PHÊ DUYỆT ĐƠN ĐĂNG KÝ
       ========================================================= */
    const loadPendingEnrollments = useCallback(async () => {
        try {
            setLoading(true);
            const response = await UserCourseApi.findAll(enrollKeyword, enrollPage, ENROLL_PAGE_SIZE);
            const resData = response?.data || response;
            
            const allItems = resData.items || resData.data?.items || [];
            const pendingItems = allItems.filter(item => item.status === "PENDING" || !item.status);

            setEnrollmentList(pendingItems);
            setEnrollPaging({
                page: resData.page || 1,
                totalPages: resData.totalPages || 1
            });
        } catch (error) {
            console.error("Lỗi tải danh sách đơn đăng ký:", error);
        } finally {
            setLoading(false);
        }
    }, [enrollKeyword, enrollPage]);

    const handleActionEnrollment = async (courseId, userId, isApproved) => {
        const actionText = isApproved ? t("enrollActionApproveText") : t("enrollActionRejectText");
        if (!window.confirm(`${t("enrollActionConfirmPrefix")} ${actionText} ${t("enrollActionConfirmSuffix")}?`)) return;

        let reason = "Không có lý do"; 
        if (!isApproved) {
            const inputReason = window.prompt(t("enrollRejectPromptReason"));
            if (inputReason && inputReason.trim() !== "") {
                reason = inputReason.trim();
            }
        }

        try {
            setLoading(true);
            const payload = {
                userId: Number(userId), 
                senderId: adminId ? Number(adminId) : null, 
                status: isApproved ? "APPROVED" : "REJECTED",
                reason: reason 
            };

            await UserCourseApi.changeEnrollStatus(courseId, payload);
            alert(t("enrollProcessSuccess"));
            loadPendingEnrollments();
        } catch (error) {
            console.error("Chi tiết lỗi nhận được từ Backend:", error);
            const serverErrorMessage = error.response?.data?.message || error.response?.data || t("enrollProcessFailed");
            alert(`Lỗi ${error.response?.status}: ${serverErrorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (activeTab === "courses") {
            loadPendingCourses();
        } else {
            loadPendingEnrollments();
        }
    }, [activeTab, loadPendingCourses, loadPendingEnrollments]);

    return (
        // 🌟 Đồng bộ dark mode toàn trang bằng lớp dark:bg-slate-900
        <div className="min-h-screen bg-slate-50/50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 font-sans transition-colors duration-200">
            <div className="max-w-7xl mx-auto">
                
                {/* Khu vực Header chính */}
                <div className="mb-8">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 bg-blue-600 dark:bg-blue-500 text-white rounded-xl shadow-sm">
                            <ShieldCheck size={22} />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("approvalCenterTitle")}
                        </h1>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mt-1.5">
                        {t("approvalCenterSub")}
                    </p>
                </div>

                {/* Khối quản lý chuyển đổi các Tab */}
                <div className="flex border-b border-slate-200 dark:border-slate-700 mb-6 gap-6 select-none">
                    <button
                        onClick={() => setActiveTab("courses")}
                        className={`pb-3 text-sm font-bold transition-all flex items-center gap-2 relative ${
                            activeTab === "courses" 
                                ? "text-blue-600 dark:text-blue-400" 
                                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        }`}
                    >
                        <Layers size={16} />
                        {t("tabApproveCourse")}
                        {activeTab === "courses" && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab("enrollments")}
                        className={`pb-3 text-sm font-bold transition-all flex items-center gap-2 relative ${
                            activeTab === "enrollments" 
                                ? "text-blue-600 dark:text-blue-400" 
                                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        }`}
                    >
                        <BookOpen size={16} />
                        {t("tabApproveEnrollment")}
                        {activeTab === "enrollments" && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" />
                        )}
                    </button>
                </div>

                {/* =========================================================
                    NỘI DUNG TAB 1: PHÊ DUYỆT KHÓA HỌC
                    ========================================================= */}
                {activeTab === "courses" && (
                    <div className="space-y-4">
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm">
                            <CourseApprovalDashboard 
                                courses={courses}
                                loading={loading}
                                onRefresh={loadPendingCourses}
                                onApprove={handleApproveCourse}
                                onReject={handleRejectCourseClick}
                            />
                        </div>
                        {courses.length > 0 && (
                            <div className="px-6 py-2 flex justify-end">
                                <Pagination currentPage={coursePaging.page} totalPages={coursePaging.totalPages} onPageChange={setCoursePage} />
                            </div>
                        )}
                    </div>
                )}

                {/* =========================================================
                    NỘI DUNG TAB 2: PHÊ DUYỆT ĐƠN ĐĂNG KÝ HỌC VIÊN
                    ========================================================= */}
                {activeTab === "enrollments" && (
                    <div className="space-y-4">
                        {/* Hộp tìm kiếm thông minh */}
                        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex gap-3 max-w-md">
                            <input
                                type="text"
                                value={enrollSearch}
                                placeholder={t("enrollSearchPlaceholder")}
                                onChange={(e) => setEnrollSearch(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && setEnrollKeyword(enrollSearch)}
                                className="flex-1 border border-slate-200 dark:border-slate-700 bg-slate-50/40 dark:bg-slate-900 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                            />
                            <button onClick={() => setEnrollKeyword(enrollSearch)} className="p-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white rounded-lg transition">
                                <Search size={16} />
                            </button>
                        </div>

                        {/* Bảng phân phối đơn đăng ký khóa học */}
                        <div className="bg-white dark:bg-slate-800 rounded-xl border border-gray-200 dark:border-slate-700 overflow-hidden shadow-sm">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 text-sm text-gray-600 dark:text-slate-400">
                                    <tr>
                                        <th className="px-6 py-4 text-left">{t("thStudent")}</th>
                                        <th className="px-6 py-4 text-left">{t("thRequestedCourse")}</th>
                                        <th className="px-6 py-4 text-left w-52">{t("thRegistrationTime")}</th>
                                        <th className="px-6 py-4 text-center w-40">{t("thActions")}</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-slate-700 text-sm text-gray-700 dark:text-slate-300">
                                    {loading ? (
                                        <tr><td colSpan="4" className="py-14 text-center text-gray-400 dark:text-slate-500">{t("loadingData")}</td></tr>
                                    ) : pendingEnrollments.length === 0 ? (
                                        <tr><td colSpan="4" className="py-14 text-center text-gray-500 dark:text-slate-400">{t("noPendingEnrollments")}</td></tr>
                                    ) : (
                                        pendingEnrollments.map(enroll => (
                                            <tr key={`${enroll.userId}-${enroll.courseId}`} className="hover:bg-gray-50/60 dark:hover:bg-slate-700/40 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold text-xs rounded-full flex items-center justify-center border border-blue-100 dark:border-blue-900 uppercase">
                                                            {enroll.username?.charAt(0) || <User size={13} />}
                                                        </div>
                                                        <div>
                                                            <div className="font-semibold text-gray-900 dark:text-white">{enroll.fullname || enroll.username}</div>
                                                            <span className="text-[11px] text-gray-400 dark:text-slate-500">{t("studentIdLabel")}: #{enroll.userId}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="font-semibold text-gray-800 dark:text-slate-200">{enroll.courseName || `Khóa học #${enroll.courseId}`}</div>
                                                    <span className="text-[11px] text-gray-400 dark:text-slate-500">{t("courseIdLabel")}: #{enroll.courseId}</span>
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 dark:text-slate-400">
                                                    {enroll.createdAt ? new Date(enroll.createdAt).toLocaleString("vi-VN") : t("justNow")}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex justify-center items-center gap-1">
                                                        <button 
                                                            onClick={() => handleActionEnrollment(enroll.courseId, enroll.userId, true)}
                                                            className="p-2 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30 rounded-xl transition-all"
                                                            title={t("titleApproveEnroll")}
                                                        >
                                                            <CheckCircle2 size={18} />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleActionEnrollment(enroll.courseId, enroll.userId, false)}
                                                            className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-all"
                                                            title={t("titleRejectEnroll")}
                                                        >
                                                            <XCircle size={18} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                            
                            {/* Phân trang Tab Đơn đăng ký */}
                            {pendingEnrollments.length > 0 && (
                                <div className="px-6 py-4 border-t border-gray-100 dark:border-slate-700 flex justify-end">
                                    <Pagination currentPage={enrollPaging.page} totalPages={enrollPaging.totalPages} onPageChange={setEnrollPage} />
                                </div>
                            )}
                        </div>
                    </div>
                )}

            </div>

            {/* Modal từ chối khóa học đồng bộ từ CourseDashboard */}
            <RejectCourseModal
                open={rejectOpen}
                course={selectedCourse}
                onClose={() => { setRejectOpen(false); setSelectedCourse(null); }}
                onConfirm={handleConfirmRejectCourse}
            />
        </div>
    );
}

export default ApprovalCenter;