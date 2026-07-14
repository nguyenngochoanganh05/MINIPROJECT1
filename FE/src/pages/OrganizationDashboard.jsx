import { useEffect, useState } from "react";
import { OrganizationApi } from "../api/organizationApi";
import OrganizationTable from "../component/organization/OrgTable";
import OrganizationCreateModal from "../component/organization/OrgCreateModal";
import OrganizationEditModal from "../component/organization/OrgEditModal";
import OrganizationDetailModal from "../component/organization/OrgDetailModal";
import DeleteOrganizationDialog from "../component/organization/DeleteOrg";
import UserListModal from "../component/organization/UserListModal";
import CourseListModal from "../component/organization/CourseListModal";
import Pagination from "../component/common/Pagination";
import { FileApi } from "../api/fileApi";
import { OrganizationUserApi } from "../api/organizationApi";
import { OrganizationCourseApi } from "../api/organizationApi";
function OrganizationDashboard() {
    const [organizations, setOrganizations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0,
    });
    // Modal
    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [userModalOpen, setUserModalOpen] = useState(false);
    const [courseModalOpen, setCourseModalOpen] = useState(false);
    // Selected Organization
    const [selectedOrganization, setSelectedOrganization] = useState(null);
    // ==========================
    // Load Organization
    // ==========================
    const loadOrganizations = async () => {
        try {
        setLoading(true);
        const response = await OrganizationApi.findAll(searchKeyword, page, 10);
        const items = response.items || [];

        // Gọi API đếm cho từng tổ chức
        const organizationsWithCounts = await Promise.all(
            items.map(async (org) => {
                // Gọi API lấy User để lấy totalElements
                const userRes = await OrganizationUserApi.getOrgUsers(org.id, "", 1, 1);
                // Gọi API lấy Khóa học để lấy totalElements
                const courseRes = await OrganizationCourseApi.getOrgCourse(org.id, "", 1, 1);

                return {
                    ...org,
                    userCount: userRes.totalElements || 0,
                    courseCount: courseRes.totalElements || 0
                };
            })
        );

        setOrganizations(organizationsWithCounts);
            // Paging
            setPaging({
                page: response.page,
                size: response.size,
                totalPages: response.totalPages,
                totalElements: response.totalElements,
            });
        } catch (error) {
            console.error(error);
            alert(
                "Không thể tải danh sách: " +
                (error.response?.data?.message || error.message)
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrganizations();
    }, [page, searchKeyword]);
    // ==========================
    // Search
    // ==========================
    const handleSearch = () => {
        setPage(1);
        setSearchKeyword(search);
    };
    // ==========================
    // Detail
    // ==========================
    const openDetail = (organization) => {
        setSelectedOrganization(organization);
        setDetailOpen(true);
    };
    // ==========================
    // Edit
    // ==========================
    const openEdit = (organization) => {
        setSelectedOrganization(organization);
        setEditOpen(true);
    };
    // ==========================
    // Delete
    // ==========================
    const openDelete = (organization) => {
        setSelectedOrganization(organization);
        setDeleteOpen(true);
    };

    const handleViewUsers = (org) => {
        setSelectedOrganization(org);
        setUserModalOpen(true);
    };

    const handleViewCourses = (org) => {
        setSelectedOrganization(org);
        setCourseModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto py-8 px-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Quản lý tổ chức</h1>
                        <p className="text-gray-500 text-sm mt-1">Quản lý các tổ chức trong hệ thống</p>
                    </div>
                    <button
                        onClick={() => setCreateOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium text-sm transition-all shadow-sm flex items-center gap-2"
                    >
                        + Thêm tổ chức
                    </button>
                </div>

                {/* Search Box: Thiết kế mỏng, khớp với ảnh */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
                    <div className="flex gap-3">
                        <input
                            type="text"
                            value={search}
                            placeholder="Tìm kiếm theo tên tổ chức..."
                            onChange={(e) => setSearch(e.target.value)}
                            className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition"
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
                <OrganizationTable
                    organizations={organizations}
                    loading={loading}
                    onDetail={openDetail}
                    onEdit={openEdit}
                    onDelete={openDelete}
                    onViewUsers={handleViewUsers}      // Truyền hàm vào
                    onViewCourses={handleViewCourses}  // Truyền hàm vào
                />
                {/* Footer */}
                <div
                    className="
                        flex
                        justify-between
                        items-center
                        mt-6
                    "
                >
                    <div className="text-gray-500 text-sm">
                       Tổng số tổ chức:
                        <span className="font-semibold ml-2">
                            {paging.totalElements}
                        </span>
                    </div>
                    <Pagination
                        page={paging.page}
                        totalPages={paging.totalPages}
                        onPageChange={(newPage) =>
                            setPage(newPage)
                        }
                    />
                </div>
            </div>
            {/* Create Organization */}
            <OrganizationCreateModal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onSuccess={loadOrganizations}
            />
            {/* Edit Organization */}
            <OrganizationEditModal
                open={editOpen}
                organization={selectedOrganization}
                onClose={() => {
                    setEditOpen(false);
                    setSelectedOrganization(null);
                }}
                onSuccess={loadOrganizations}
            />
            {/* Detail Organization */}
            <OrganizationDetailModal
                open={detailOpen}
                organizationId={selectedOrganization?.id}
                onClose={() => {
                    setDetailOpen(false);
                    setSelectedOrganization(null);
                }}
            />
            {/* Delete Organization */}
            <DeleteOrganizationDialog
                open={deleteOpen}
                organization={selectedOrganization}
                onClose={() => {
                    setDeleteOpen(false);
                    setSelectedOrganization(null);
                }}
                onSuccess={loadOrganizations}
            />
            {/* Modal danh sách người dùng */}
            {userModalOpen && (
                <UserListModal 
                    orgId={selectedOrganization?.id} 
                    onClose={() => setUserModalOpen(false)} 
                />
            )}

            {/* Modal danh sách khóa học */}
            {courseModalOpen && (
                <CourseListModal 
                    orgId={selectedOrganization?.id} 
                    onClose={() => setCourseModalOpen(false)} 
                />
            )}
        </div>
    );
}
export default OrganizationDashboard;