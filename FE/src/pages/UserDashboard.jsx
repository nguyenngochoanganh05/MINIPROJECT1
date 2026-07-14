import { useEffect, useState } from "react";

import { UserApi } from "../api/userApi";

import UserTable from "../component/user/UserTable";
import Pagination from "../component/common/Pagination";
import { useAuth } from "../context/AuthContext";
import UserCreateModal from "../component/user/UserCreateModal";
import UserEditModal from "../component/user/UserEditModal";
import UserDetailModal from "../component/user/UserDetailModal";
import DeleteConfirmDialog from "../component/user/DeleteConfirmDialog";
import UserCourseModal from "../component/user/UserCourseModal";
import { OrganizationFileApi, OrganizationUserApi } from "../api/organizationApi";

function UserDashboard() {
    /* ===========================
            Danh sách User
    ============================ */
    const { user, loading: authLoading } = useAuth(); // Lấy loading từ AuthContext
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    /* ===========================
            Search
    ============================ */
    const [search, setSearch] = useState("");
    const [keyword, setKeyword] = useState("");
    /* ===========================
            Pagination
    ============================ */
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0
    });
    /* ===========================
            Create Modal
    ============================ */
    const [createOpen, setCreateOpen] = useState(false);
    /* ===========================
            Edit Modal
    ============================ */
    const [editOpen, setEditOpen] = useState(false);
    /* ==========================
            Detail Modal
    ============================ */
    const [detailOpen, setDetailOpen] = useState(false);
    /* ===========================
            Delete Dialog
    ============================ */
    const [deleteOpen, setDeleteOpen] = useState(false);
    /* ===========================
            User Selected
    =========================== */
    const [selectedUser, setSelectedUser] = useState(null);
    const [selectedUserId, setSelectedUserId] = useState(null);

    const [courseModalOpen, setCourseModalOpen] = useState(false);
    /* ===========================
            Load User
    ============================ */
    
    const loadUsers = async () => {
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

            if (isSuperAdmin) {
                // Lấy toàn bộ người dùng cho SuperAdmin
                response = await UserApi.getAllUsers(search, page, paging.size);
            } else if (isAdmin) {
                // Kiểm tra organizationId
                const profileRes = await UserApi.getMyProfile(); 
                const orgId = profileRes.data?.organizationId;
                if (!orgId) {
                    throw new Error("Tài khoản ADMIN này chưa được gán tổ chức.");
                }
                // Lấy người dùng của tổ chức cụ thể
                response = await OrganizationUserApi.getOrgUsers(
                    orgId, 
                    search, 
                    page, 
                    paging.size
                );
            } else {
                throw new Error("Không có quyền truy cập danh sách người dùng.");
            }
            
            setUsers(response.items || []);
            setPaging({
                page: response.page,
                size: response.size,
                totalPages: response.totalPages,
                totalElements: response.totalElements
            });
        } catch (error) {
            console.error("Lỗi tải danh sách:", error);
            // Có thể thêm state để hiển thị lỗi ra giao diện cho người dùng
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Chỉ load khi auth đã xong và có user
        if (!authLoading && user) {
            loadUsers();
        }
    }, [page, keyword, authLoading, user]);
    /* ===========================
            Search
    ============================ */
    const handleSearch = () => {
        setPage(1);
        setKeyword(search);
    };
    /* ===========================
            Create Success
    ============================ */
    const handleCreateSuccess = () => {
        loadUsers();
    };
    /* ===========================
            Edit User
    ============================ */
    const handleEdit = async (user) => {
        try {
            const response = await UserApi.getUserById(
                user.id
            );
            setSelectedUser(
                response.data
            );
            setEditOpen(true);
        } catch (error) {
            console.error(error);
            alert("Không lấy được dữ liệu.");
        }
    };
    /* ===========================
            Detail User
    ============================ */
    const handleDetail = (user) => {
        setSelectedUserId(
            user.id
        );
        setDetailOpen(true);
    };
    /* ===========================
            Delete
    ============================ */
    const handleDeleteClick = (user) => {
        setDeleteOpen(true);
        setSelectedUser(user);
    };
    const handleDeleteUser = async (id) => {
        try {
            await UserApi.deleteUser(id);
            alert("Xóa thành công.");
            loadUsers();
        } catch (error) {
            alert(
                error.response?.data?.message ||
                "Không thể xóa."
            );
            throw error;
        }
    };
    const handleViewCourses = (user) => {
        setSelectedUserId(user.id);
        setCourseModalOpen(true);
    };
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto py-8 px-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Quản lý Người dùng</h1>
                    <p className="text-gray-500 text-sm mt-1">Quản lý người dùng trong hệ thống</p>
                </div>
                <button
                    onClick={() => setCreateOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm"
                >
                    + Thêm người dùng
                </button>
            </div>

            {/* Search Box: Thiết kế mỏng, tinh tế như ảnh */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={search}
                        placeholder="Tìm kiếm theo tên người dùng..."
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    />
                    <button
                        onClick={handleSearch}
                        className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition"
                    >
                        Tìm kiếm
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <UserTable
                    users={users}
                    loading={loading}
                    onDetail={handleDetail}
                    onEdit={handleEdit}
                    onDelete={handleDeleteClick}
                    onViewCourses={handleViewCourses}
                />
                
                {/* Pagination (Tùy chỉnh màu sắc cho nhẹ nhàng hơn) */}
                {!loading && users.length > 0 && (
                    <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Tổng số người dùng: <span className="font-semibold text-gray-900">{paging.totalElements}</span>
                        </div>
                        <Pagination
                            currentPage={paging.page}
                            totalPages={paging.totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                )}
            </div>
        </div>
            {/* Create */}
            <UserCreateModal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onSuccess={handleCreateSuccess}
            />
            {/* Edit */}
            <UserEditModal
                open={editOpen}
                user={selectedUser}
                onClose={() => {
                    setEditOpen(false);
                    setSelectedUser(null);
                }}
                onSuccess={loadUsers}
            />
            {/* Detail */}
            <UserDetailModal
                open={detailOpen}
                userId={selectedUserId}
                onClose={() => {
                    setDetailOpen(false);
                    setSelectedUserId(null);
                }}
            />
            {/* Delete */}
            <DeleteConfirmDialog
                open={deleteOpen}
                user={selectedUser}
                onClose={() => {
                    setDeleteOpen(false);
                    setSelectedUser(null);
                }}
                onConfirm={handleDeleteUser}
            />
            <UserCourseModal 
                open={courseModalOpen} 
                userId={selectedUserId} 
                onClose={() => setCourseModalOpen(false)} 
            />
        </div>
    );
}
export default UserDashboard;