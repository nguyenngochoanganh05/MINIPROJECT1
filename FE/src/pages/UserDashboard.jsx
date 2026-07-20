import { useEffect, useState, useCallback } from "react";
import { UserApi } from "../api/userApi";
import UserTable from "../component/user/UserTable";
import Pagination from "../component/common/Pagination";
import { useAuth } from "../context/AuthContext";
import UserCreateModal from "../component/user/UserCreateModal";
import UserEditModal from "../component/user/UserEditModal";
import UserDetailModal from "../component/user/UserDetailModal";
import DeleteConfirmDialog from "../component/user/DeleteConfirmDialog";
import UserCourseModal from "../component/user/UserCourseModal";
import { OrganizationUserApi } from "../api/organizationApi";
import { useLanguage } from "../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật đa ngôn ngữ

function UserDashboard() {
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    const { user, loading: authLoading } = useAuth(); 
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    
    const [search, setSearch] = useState("");
    const [keyword, setKeyword] = useState("");
    
    const [roleFilter, setRoleFilter] = useState(""); 
    const [sortCriteria, setSortCriteria] = useState(["id,desc"]); 

    // Bộ lọc tổ chức dành cho Super Admin
    const [orgFilter, setOrgFilter] = useState(""); 

    const [page, setPage] = useState(1);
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
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState(null);
    const [courseModalOpen, setCourseModalOpen] = useState(false);

    const roles = Array.isArray(user?.roleName) ? user.roleName : [user?.roleName];
    const isSuperAdmin = roles.includes("ROLE_SUPER_ADMIN") || roles.includes("SUPER_ADMIN");
    const isAdmin = roles.includes("ROLE_ADMIN") || roles.includes("ADMIN");

    const loadUsers = useCallback(async () => {
        if (authLoading || !user) return; 

        try {
            setLoading(true);
            let response;
            
            const apiParams = {
                username: keyword || null, 
                roleId: roleFilter ? Number(roleFilter) : null,
                sort: sortCriteria,
                page: page,
                size: paging.size
            };

            if (isSuperAdmin) {
                response = await UserApi.getAllUsers(apiParams);
            } else if (isAdmin) {
                const profileRes = await UserApi.getMyProfile(); 
                const orgId = profileRes.data?.organizationId || profileRes?.organizationId;
                
                if (!orgId) {
                    throw new Error(t("adminOrgMissingError") || "Tài khoản ADMIN này chưa được gán tổ chức.");
                }
                response = await OrganizationUserApi.getOrgUsers(orgId, apiParams);
            } else {
                throw new Error(t("accessDeniedError") || "Không có quyền truy cập danh sách người dùng.");
            }
            
            const responseData = response?.data || response;
            const items = responseData.items || responseData.data?.items || [];

            let finalItems = items;
            let finalTotalElements = responseData.totalElements || 0;

            if (isSuperAdmin && orgFilter === "none") {
                finalItems = items.filter(
                    (u) => !u.organizationId && !u.organizationName
                );
                finalTotalElements = finalItems.length;
            }

            setUsers(finalItems);
            setPaging({
                page: responseData.page || 1,
                size: responseData.size || 10,
                totalPages: isSuperAdmin && orgFilter === "none" ? 1 : (responseData.totalPages || 1),
                totalElements: finalTotalElements
            });
        } catch (error) {
            console.error("Lỗi tải danh sách người dùng:", error);
            alert(error.message || t("loadUsersError") || "Không thể tải danh sách người dùng.");
        } finally {
            setLoading(false);
        }
    }, [authLoading, user, isSuperAdmin, isAdmin, keyword, roleFilter, orgFilter, sortCriteria, page, paging.size, t]);

    useEffect(() => {
        if (!authLoading && user) {
            loadUsers();
        }
    }, [loadUsers]);

    const handleSearch = () => {
        setPage(1);
        setKeyword(search);
    };

    const handleCreateSuccess = () => {
        loadUsers();
    };

    const handleEdit = async (user) => {
        try {
            const response = await UserApi.getUserById(user.id);
            const resData = response.data?.data || response.data || response;
            setSelectedUser(resData);
            setEditOpen(true);
        } catch (error) {
            console.error(error);
            alert(t("fetchDataError") || "Không lấy được dữ liệu.");
        }
    };

    const handleDetail = (user) => {
        setSelectedUserId(user.id);
        setDetailOpen(true);
    };

    const handleDeleteClick = (user) => {
        setDeleteOpen(true);
        setSelectedUser(user);
    };

    const handleDeleteUser = async (id) => {
        try {
            await OrganizationUserApi.deleteUser(id);
            alert(t("deleteSuccess") || "Xóa thành công.");
            loadUsers();
        } catch (error) {
            alert(error.response?.data?.message || t("deleteFailed") || "Không thể xóa.");
            throw error;
        }
    };

    const handleViewCourses = (user) => {
        setSelectedUserId(user.id);
        setCourseModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-gray-50/50 dark:bg-[#0f172a] font-sans transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("navUser") || "Quản lý Người dùng"}
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {t("userManagementSub") || "Quản lý thành viên, giảng viên và học viên trong toàn bộ hệ thống."}
                        </p>
                    </div>
                    <button
                        onClick={() => setCreateOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm active:scale-95 flex items-center gap-2 cursor-pointer"
                    >
                        + {t("addUser") || "Thêm người dùng"}
                    </button>
                </div>

                {/* Search Box & Filters Toolbar */}
                <div className="bg-white dark:bg-[#151f32] rounded-xl border border-slate-200/80 dark:border-slate-800 p-4 mb-6 shadow-sm flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between transition-colors duration-200">
                    <div className="flex gap-3 flex-1">
                        <input
                            type="text"
                            value={search}
                            placeholder={t("searchUserPlaceholder") || "Tìm kiếm theo username..."}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
                            className="flex-1 border border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-[#0f172a]/50 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0f172a] transition"
                        />
                        <button
                            onClick={handleSearch}
                            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition shadow-sm active:scale-95 cursor-pointer shrink-0"
                        >
                            {t("searchButton") || "Tìm kiếm"}
                        </button>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3 items-center">
                        {/* CHỈ HIỂN THỊ BỘ LỌC TỔ CHỨC NẾU LÀ SUPER ADMIN */}
                        {isSuperAdmin && (
                            <div className="min-w-[210px] w-full sm:w-auto">
                                <select
                                    value={orgFilter}
                                    onChange={(e) => { setOrgFilter(e.target.value); setPage(1); }}
                                    className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-700 dark:text-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
                                >
                                    <option value="">{t("allOrganizations") || "Tất cả các tổ chức"}</option>
                                    <option value="none">{t("noOrganization") || "Không thuộc tổ chức nào"}</option>
                                </select>
                            </div>
                        )}

                        {/* SELECT BOX LỌC VAI TRÒ */}
                        <div className="min-w-[180px] w-full sm:w-auto">
                            <select
                                value={roleFilter}
                                onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
                                className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-700 dark:text-slate-300 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
                            >
                                <option value="">{t("allRoles") || "Tất cả vai trò"}</option>
                                <option value="4">{t("roleStudent") || "Học viên (STUDENT)"}</option>
                                <option value="3">{t("roleInstructor") || "Giảng viên (INSTRUCTOR)"}</option>
                                <option value="2">{t("roleAdmin") || "Quản trị viên (ADMIN)"}</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Table Component */}
                <UserTable
                    users={users}
                    loading={loading}
                    onDetail={handleDetail}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                    onViewCourses={handleViewCourses}
                    sortCriteria={sortCriteria} 
                    onSortChange={setSortCriteria}
                    onPageChange={setPage}
                />
                
                {/* Footer Phân trang */}
                {!loading && users.length > 0 && (
                    <div className="px-6 py-4 mt-6 border-t border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-200">
                        <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                            {t("totalDisplayPrefix") || "Tổng cộng hiển thị:"}{" "}
                            <span className="text-slate-800 dark:text-slate-200 font-bold bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                                {paging.totalElements}
                            </span>{" "}
                            {t("totalDisplaySuffix") || "người dùng"}
                        </div>
                        {orgFilter !== "none" && (
                            <Pagination
                                currentPage={paging.page} 
                                totalPages={paging.totalPages}
                                onPageChange={setPage}
                            />
                        )}
                    </div>
                )}
            </div>

            {/* Modals */}
            <UserCreateModal open={createOpen} onClose={() => setCreateOpen(false)} onSuccess={handleCreateSuccess} />
            <UserEditModal
                open={editOpen}
                user={selectedUser}
                onClose={() => { setEditOpen(false); setSelectedUser(null); }}
                onSuccess={loadUsers}
            />
            <UserDetailModal open={detailOpen} userId={selectedUserId} onClose={() => { setDetailOpen(false); setSelectedUserId(null); }} />
            <DeleteConfirmDialog
                open={deleteOpen}
                user={selectedUser}
                onClose={() => { setDeleteOpen(false); setSelectedUser(null); }}
                onConfirm={handleDeleteUser}
            />
            <UserCourseModal open={courseModalOpen} userId={selectedUserId} onClose={() => setCourseModalOpen(false)} />
        </div>
    );
}
export default UserDashboard;