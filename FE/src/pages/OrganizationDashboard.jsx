import { useEffect, useState, useCallback } from "react";
import { OrganizationApi } from "../api/organizationApi";
import OrganizationTable from "../component/organization/OrgTable";
import OrganizationCreateModal from "../component/organization/OrgCreateModal";
import OrganizationEditModal from "../component/organization/OrgEditModal";
import OrganizationDetailModal from "../component/organization/OrgDetailModal";
import DeleteOrganizationDialog from "../component/organization/DeleteOrg";
import UserListModal from "../component/organization/UserListModal";
import CourseListModal from "../component/organization/CourseListModal";
import Pagination from "../component/common/Pagination";
import { useLanguage } from "../context/LanguageContext"; // 🌟 Tích hợp Hook ngôn ngữ
import { Plus, Search } from "lucide-react"; // Đồng bộ Icon hệ thống

function OrganizationDashboard() {
    const { t } = useLanguage(); // Khởi tạo hook đa ngôn ngữ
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

    // Modals State
    const [createOpen, setCreateOpen] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [userModalOpen, setUserModalOpen] = useState(false);
    const [courseModalOpen, setCourseModalOpen] = useState(false);
    
    // Selected Target Organization
    const [selectedOrganization, setSelectedOrganization] = useState(null);

    // ==========================
    // Load Organizations
    // ==========================
    const loadOrganizations = useCallback(async () => {
        try {
            setLoading(true);
            const response = await OrganizationApi.findAll(searchKeyword, page, 10);
            const responseData = response?.data || response;
            const items = responseData.items || responseData.data?.items || [];

            setOrganizations(items);

            setPaging({
                page: responseData.page || 1,
                size: responseData.size || 10,
                totalPages: responseData.totalPages || 1,
                totalElements: responseData.totalElements || 0,
            });
        } catch (error) {
            console.error(error);
            const errorMsg = error.response?.data?.message || error.message;
            alert((t("loadOrgListError") || "Không thể tải danh sách tổ chức: ") + errorMsg);
        } finally {
            setLoading(false);
        }
    }, [page, searchKeyword, t]);

    useEffect(() => {
        loadOrganizations();
    }, [loadOrganizations]);
    
    // ==========================
    // Filter Actions
    // ==========================
    const handleSearch = () => {
        setPage(1);
        setSearchKeyword(search);
    };

    const openDetail = (org) => {
        setSelectedOrganization(org);
        setDetailOpen(true);
    };

    const openEdit = (org) => {
        setSelectedOrganization(org);
        setEditOpen(true);
    };

    const openDelete = (org) => {
        setSelectedOrganization(org);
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
        <div className="min-h-screen bg-gray-50/50 dark:bg-[#0f172a] transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-6 py-10">
                
                {/* Dashboard Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                            {t("orgManagement") || "Quản lý tổ chức"}
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
                            {t("orgManagementSub") || "Quản lý và phân phối cấu trúc các tổ chức trong toàn bộ hệ thống."}
                        </p>
                    </div>
                    <button
                        onClick={() => setCreateOpen(true)}
                        className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm shadow-blue-500/10 active:scale-95 flex items-center gap-2 cursor-pointer"
                    >
                        <Plus size={16} /> {t("addOrg") || "Thêm tổ chức"}
                    </button>
                </div>

                {/* Filter Toolbar / Search Area */}
                <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200/80 dark:border-slate-800/60 p-4 mb-6 shadow-sm transition-colors duration-200">
                    <div className="flex gap-3">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={search}
                                placeholder={t("searchOrgPlaceholder") || "Tìm kiếm theo tên tổ chức..."}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
                                className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/30 dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl pl-4 pr-10 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white dark:focus:bg-[#0f172a] transition"
                            />
                            <Search size={16} className="absolute right-3.5 top-3 text-slate-400 pointer-events-none" />
                        </div>
                        <button
                            onClick={handleSearch}
                            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-xl font-semibold text-sm transition shadow-sm shadow-blue-500/10 active:scale-95 cursor-pointer"
                        >
                            {t("searchButton") || "Tìm kiếm"}
                        </button>
                    </div>
                </div>

                {/* Data Grid Table View */}
                <div className="bg-white dark:bg-[#151f32] rounded-2xl shadow-sm border border-slate-200/90 dark:border-slate-800/80 overflow-hidden transition-colors duration-200">
                    <OrganizationTable
                        organizations={organizations}
                        loading={loading}
                        onDetail={openDetail}
                        onEdit={openEdit}
                        onDelete={openDelete}
                        onViewUsers={handleViewUsers}      
                        onViewCourses={handleViewCourses}  
                    />
                </div>

                {/* Grid Footer Pagination Area */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-6 border-t border-slate-200/60 dark:border-slate-800/80 pt-4 transition-colors duration-200">
                    <div className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                        {t("total") || "Tổng cộng"}: <span className="text-slate-800 dark:text-slate-200 font-bold bg-slate-100 dark:bg-[#0f172a]/60 px-2 py-0.5 rounded-xl border border-slate-200/20 dark:border-slate-800/40">{paging.totalElements}</span> {t("orgsCount") || "tổ chức"}
                    </div>
                    <Pagination
                        currentPage={paging.page}
                        totalPages={paging.totalPages}
                        onPageChange={(newPage) => setPage(newPage)}
                    />
                </div>
            </div>

            {/* Create Modal Wrapper */}
            <OrganizationCreateModal
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onSuccess={loadOrganizations}
            />

            {/* Edit Modal Wrapper */}
            <OrganizationEditModal
                open={editOpen}
                organization={selectedOrganization}
                onClose={() => {
                    setEditOpen(false);
                    setSelectedOrganization(null);
                }}
                onSuccess={loadOrganizations}
            />

            {/* Detail Modal Wrapper */}
            <OrganizationDetailModal
                open={detailOpen}
                organizationId={selectedOrganization?.id}
                onClose={() => {
                    setDetailOpen(false);
                    setSelectedOrganization(null);
                }}
            />

            {/* Delete Control Dialog */}
            <DeleteOrganizationDialog
                open={deleteOpen}
                organization={selectedOrganization}
                onClose={() => {
                    setDeleteOpen(false);
                    setSelectedOrganization(null);
                }}
                onSuccess={loadOrganizations}
            />

            {/* Organization Members Sub-Grid Modal */}
            {userModalOpen && (
                <UserListModal 
                    orgId={selectedOrganization?.id} 
                    onClose={() => setUserModalOpen(false)} 
                />
            )}

            {/* Organization Courses Sub-Grid Modal */}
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