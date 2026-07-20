import React from "react";
import Loading from "../common/Loading";
import EmptyState from "../common/EmptyState";
import OrgLogoCell from "../common/OrgLogoCell";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hook đa ngôn ngữ hệ thống
import { Eye, Pencil, Trash2, Users, BookOpen } from "lucide-react";

function OrganizationTable({
    organizations = [],
    loading = false,
    onDetail,
    onEdit,
    onDelete,
}) {
    const navigate = useNavigate();
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật

    if (loading) return <Loading />;
    
    if (!organizations.length) {
        return (
            <EmptyState 
                title={t("noOrgTitle") || "Chưa có tổ chức"} 
                description={t("noOrgDesc") || "Hiện chưa có tổ chức nào trong hệ thống."} 
            />
        );
    }

    return (
        <div className="bg-white dark:bg-[#151f32] rounded-xl shadow-sm border border-gray-200 dark:border-slate-800/80 overflow-hidden transition-colors duration-200">
            <table className="w-full table-fixed border-collapse"> 
                <thead className="bg-gray-50 dark:bg-[#0f172a]/40 border-b border-gray-150 dark:border-slate-800">
                    <tr className="text-sm font-semibold text-gray-700 dark:text-slate-300 select-none">
                        <th className="px-6 py-4 text-left w-[80px]">ID</th>
                        <th className="px-6 py-4 text-left w-[120px]">{t("logo") || "Logo"}</th>
                        <th className="px-6 py-4 text-left">{t("organizationName") || "Tên tổ chức"}</th>
                        <th className="px-6 py-4 text-center w-[160px]">{t("users") || "Người dùng"}</th>
                        <th className="px-6 py-4 text-center w-[160px]">{t("courses") || "Khóa học"}</th>
                        <th className="px-6 py-4 text-center w-[180px]">{t("actions") || "Thao tác"}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-sm text-gray-600 dark:text-slate-300">
                    {organizations.map((org) => (
                        <tr key={org.id} className="hover:bg-gray-50/60 dark:hover:bg-[#0f172a]/20 transition-colors">
                            {/* Dữ liệu ID */}
                            <td className="px-6 py-4 font-medium text-gray-500 dark:text-slate-400">{org.id}</td>
                            
                            {/* Dữ liệu Logo */}
                            <td className="px-6 py-4">
                                <div className="flex items-center">
                                    <OrgLogoCell logoKey={org.logo} />
                                </div>
                            </td>
                            
                            {/* Dữ liệu Tên tổ chức */}
                            <td className="px-6 py-4 font-semibold text-gray-900 dark:text-slate-100 truncate">
                                {org.name}
                            </td>
                            
                            {/* Cột điều hướng thành viên */}
                            <td className="px-6 py-4 text-center">
                                <button
                                    onClick={() => navigate(`/organization/${org.id}/users`)}
                                    className="inline-flex items-center justify-center size-9 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-all shadow-sm border border-transparent hover:border-blue-100 dark:hover:border-blue-900/50 bg-gray-50/50 dark:bg-[#0f172a]/40 cursor-pointer active:scale-95"
                                    title={t("viewOrgUsers") || "Danh sách người dùng"}
                                >
                                    <Users size={17} />
                                </button>
                            </td>
                            
                            {/* Cột điều hướng khóa học */}
                            <td className="px-6 py-4 text-center">
                                <button
                                    onClick={() => navigate(`/organization/${org.id}/courses`)}
                                    className="inline-flex items-center justify-center size-9 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 rounded-xl transition-all shadow-sm border border-transparent hover:border-indigo-100 dark:hover:border-indigo-900/50 bg-gray-50/50 dark:bg-[#0f172a]/40 cursor-pointer active:scale-95"
                                    title={t("viewOrgCourses") || "Danh sách khóa học"}
                                >
                                    <BookOpen size={17} />
                                </button>
                            </td>

                            {/* Khối Thao tác hành động CRUD */}
                            <td className="px-6 py-4">
                                <div className="flex justify-center items-center gap-1">
                                    <button 
                                        onClick={() => onDetail(org)} 
                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-xl transition-colors cursor-pointer" 
                                        title={t("viewDetail") || "Chi tiết"}
                                    >
                                        <Eye size={18} />
                                    </button>
                                    <button 
                                        onClick={() => onEdit(org)} 
                                        className="p-2 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 rounded-xl transition-colors cursor-pointer" 
                                        title={t("edit") || "Sửa"}
                                    >
                                        <Pencil size={18} />
                                    </button>
                                    <button 
                                        onClick={() => onDelete(org)} 
                                        className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors cursor-pointer" 
                                        title={t("delete") || "Xóa"}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default OrganizationTable;