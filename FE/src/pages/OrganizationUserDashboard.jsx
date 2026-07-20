import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { OrganizationUserApi, OrganizationApi } from "../api/organizationApi";
import Pagination from "../component/common/Pagination";
import RoleBadge from "../component/common/RoleBadge";
import UserDetailModal from "../component/user/UserDetailModal"; 
import { useLanguage } from "../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật hệ thống
import { Eye, Trash2, ArrowLeft, BookOpen, ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react"; 

function OrganizationUserDashboard() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    
    const [organization, setOrganization] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const [search, setSearch] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [roleFilter, setRoleFilter] = useState(""); 
    const [sortCriteria, setSortCriteria] = useState(["id,desc"]); 

    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0,
    });

    const [selectedUserId, setSelectedUserId] = useState(null);
    const [detailOpen, setDetailOpen] = useState(false);

    const loadUsers = useCallback(async () => {
        try {
            setLoading(true);
            const orgRes = await OrganizationApi.findById(id);
            setOrganization(orgRes.data);

            const apiParams = {
                username: searchKeyword || null,
                roleId: roleFilter ? Number(roleFilter) : null,
                sort: sortCriteria,
                page: page,
                size: 10
            };

            const response = await OrganizationUserApi.getOrgUsers(id, apiParams);
            const responseData = response?.data || response;
            const items = responseData.items || responseData.data?.items || [];

            setUsers(items);
            setPaging({
                page: responseData.page || 1,
                size: responseData.size || 10,
                totalPages: responseData.totalPages || 1,
                totalElements: responseData.totalElements || 0,
            });
        } catch (err) {
            console.error(err);
            alert(t("loadOrgUsersError") || "Không thể tải danh sách người dùng.");
        } finally {
            setLoading(false);
        }
    }, [id, page, searchKeyword, roleFilter, sortCriteria, t]);

    useEffect(() => {
        if (id) {
            loadUsers();
        }
    }, [loadUsers, id]);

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
            return <ArrowUpDown size={13} className="text-gray-300 dark:text-slate-600 opacity-40 group-hover:opacity-100 transition-opacity ml-1 inline shrink-0" />;
        }
        return currentSort.split(",")[1] === "desc"
            ? <ArrowDown size={13} className="text-blue-600 dark:text-blue-400 font-bold ml-1 inline shrink-0" />
            : <ArrowUp size={13} className="text-blue-600 dark:text-blue-400 font-bold ml-1 inline shrink-0" />;
    };

    const handleOpenDetail = (userId) => {
        setSelectedUserId(userId);
        setDetailOpen(true);
    };

    const handleDelete = async (userId) => {
        if (!window.confirm(t("confirmDeleteUserFromOrg") || "Xóa người dùng khỏi tổ chức?")) return;
        try {
            await OrganizationUserApi.deleteUser(userId);
            loadUsers();
        } catch (err) {
            console.error(err);
            alert(t("deleteUserFromOrgFailed") || "Không thể xóa.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-[#0f172a] transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-6 py-10">
                
                {/* Header Section */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("organizationUsers") || "Người dùng của tổ chức"}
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
                            placeholder={t("searchUsernamePlaceholder") || "Tìm kiếm thành viên theo username..."}
                            className="flex-1 border border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0f172a] transition"
                        />
                        <button
                            onClick={handleSearch}
                            className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/10 active:scale-95 cursor-pointer"
                        >
                            {t("searchButton") || "Tìm kiếm"}
                        </button>
                    </div>
                    
                    {/* Bộ lọc Chọn vai trò người dùng */}
                    <div className="min-w-[185px]">
                        <select
                            value={roleFilter}
                            onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-700 dark:text-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
                        >
                            <option value="">{t("allRoles") || "Tất cả vai trò"}</option>
                            <option value="1">{t("roleStudent") || "Học viên (STUDENT)"}</option>
                            <option value="2">{t("roleInstructor") || "Giảng viên (INSTRUCTOR)"}</option>
                            <option value="3">{t("roleAdmin") || "Quản trị viên (ADMIN)"}</option>
                        </select>
                    </div>
                </div>

                {/* Bảng Dữ liệu người dùng */}
                <div className="bg-white dark:bg-[#151f32] rounded-2xl shadow-sm overflow-hidden border border-slate-200/90 dark:border-slate-800/80 transition-colors duration-200">
                    <div className="w-full overflow-x-auto">
                        <table className="w-full border-collapse table-fixed min-w-[950px]">
                            <thead className="bg-slate-50/70 dark:bg-[#0f172a]/40 border-b border-slate-200 dark:border-slate-800">
                                <tr className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider select-none text-left">
                                    <th className="p-4 px-6 w-16">ID</th>
                                    <th 
                                        onClick={() => handleHeaderClick("username")}
                                        className="p-4 px-6 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group"
                                    >
                                        <div className="flex items-center">
                                            {t("username") || "Username"} {renderSortIcon("username")}
                                        </div>
                                    </th>
                                    <th 
                                        onClick={() => handleHeaderClick("fullname")}
                                        className="p-4 px-6 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group"
                                    >
                                        <div className="flex items-center">
                                            {t("fullName") || "Họ tên"} {renderSortIcon("fullname")}
                                        </div>
                                    </th>
                                    <th 
                                        onClick={() => handleHeaderClick("email")}
                                        className="p-4 px-6 cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group w-[240px]"
                                    >
                                        <div className="flex items-center">
                                            Email {renderSortIcon("email")}
                                        </div>
                                    </th>
                                    <th className="p-4 px-6 text-center w-[150px]">{t("role") || "Vai trò"}</th>
                                    <th className="p-4 px-6 text-center w-[120px]">{t("courses") || "Khóa học"}</th>
                                    <th className="p-4 px-6 text-center w-[140px]">{t("actions") || "Thao tác"}</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm text-slate-600 dark:text-slate-300 divide-y divide-slate-150 dark:divide-slate-800">
                                {loading ? (
                                    <tr>
                                        <td colSpan="7" className="text-center py-16 text-slate-400 font-medium bg-white dark:bg-[#151f32]">
                                            <div className="inline-block animate-pulse text-slate-500 dark:text-slate-400">
                                                {t("loadingUsersList") || "Đang tải danh sách người dùng..."}
                                            </div>
                                        </td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="text-center py-16 text-slate-400 dark:text-slate-500 font-medium bg-white dark:bg-[#151f32]">
                                            {t("noUsersFoundMatchingFilters") || "Không tìm thấy thành viên nào phù hợp với bộ lọc."}
                                        </td>
                                    </tr>
                                ) : (
                                    users.map((user) => (
                                        <tr key={user.id} className="hover:bg-slate-50/40 dark:hover:bg-[#0f172a]/20 transition-colors">
                                            <td className="p-4 px-6 text-xs font-medium text-slate-400 dark:text-slate-500">{user.id}</td>
                                            <td className="p-4 px-6 font-semibold text-slate-900 dark:text-slate-100 truncate">{user.username}</td>
                                            <td className="p-4 px-6 font-medium text-slate-700 dark:text-slate-200 truncate">{user.fullname}</td>
                                            <td className="p-4 px-6 text-slate-500 dark:text-slate-400 truncate">{user.email}</td>
                                            <td className="p-4 px-6 text-center">
                                                <RoleBadge role={user.roleName} />
                                            </td>
                                            <td className="p-4 px-6 text-center">
                                                <button
                                                    onClick={() => navigate(`/organization/${id}/users/${user.id}/courses`)}
                                                    className="p-2 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl transition-all inline-flex justify-center cursor-pointer"
                                                    title={user.roleName === "INSTRUCTOR" ? t("viewTeachingCourses") || "Xem khóa học giảng dạy" : t("viewEnrolledCourses") || "Xem khóa học đã đăng ký"}
                                                >
                                                    <BookOpen size={18} />
                                                </button>
                                            </td>
                                            <td className="p-4 px-6 text-center">
                                                <div className="flex justify-center items-center gap-1">
                                                    <button
                                                        onClick={() => handleOpenDetail(user.id)}
                                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-all cursor-pointer"
                                                        title={t("viewDetailAndReset") || "Xem chi tiết & Reset Pass"}
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(user.id)}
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

                {/* Footer Phân trang */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 border-t border-slate-200/60 dark:border-slate-800/80 pt-4 transition-colors duration-200">
                    <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                        {t("total") || "Tổng cộng"}: <span className="text-slate-800 dark:text-slate-200 font-bold bg-slate-100 dark:bg-[#151f32] px-2 py-0.5 rounded-xl border border-slate-200/20 dark:border-slate-800/40">{paging.totalElements}</span> {t("usersCount") || "người dùng"}
                    </div>
                    <Pagination
                        currentPage={paging.page} 
                        totalPages={paging.totalPages}
                        onPageChange={setPage}
                    />
                </div>
            </div>

            <UserDetailModal
                open={detailOpen}
                userId={selectedUserId}
                onClose={() => {
                    setDetailOpen(false);
                    setSelectedUserId(null);
                }}
            />
        </div>
    );
}

export default OrganizationUserDashboard;