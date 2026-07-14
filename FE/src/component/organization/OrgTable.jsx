import Loading from "../common/Loading";
import EmptyState from "../common/EmptyState";
import OrgLogoCell from "../common/OrgLogoCell";
import { useNavigate } from "react-router-dom";
import { Eye, Pencil, Trash2, Users, BookOpen } from "lucide-react";

function OrganizationTable({
    organizations = [],
    loading = false,
    onDetail,
    onEdit,
    onDelete,
}) {
    const navigate = useNavigate();

    if (loading) return <Loading />;
    if (!organizations.length) {
        return <EmptyState title="Chưa có tổ chức" description="Hiện chưa có tổ chức nào trong hệ thống." />;
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="min-w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Logo</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Tên tổ chức</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Người dùng</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Khóa học</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {organizations.map((org) => (
                        <tr key={org.id} className="hover:bg-gray-50/80 transition-colors">
                            <td className="px-5 py-4 text-sm text-gray-600">{org.id}</td>
                            <td className="px-5 py-4">
                                <OrgLogoCell logoKey={org.logo} />
                            </td>
                            <td className="px-5 py-4 text-sm font-medium text-gray-900">{org.name}</td>
                            
                            {/* Nút Người dùng */}
                            <td className="px-5 py-4 text-center">
                                <button
                                    onClick={() => navigate(`/organization/${org.id}/users`)}
                                    className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-sm font-medium hover:underline"
                                >
                                    <Users size={16} /> {org.userCount || 0}
                                </button>
                            </td>
                            
                            {/* Nút Khóa học */}
                            <td className="px-5 py-4 text-center">
                                <button
                                    onClick={() => navigate(`/organization/${org.id}/courses`)}
                                    className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline"
                                >
                                    <BookOpen size={16} /> {org.courseCount || 0}
                                </button>
                            </td>

                            {/* Nút Thao tác */}
                            <td className="px-5 py-4">
                                <div className="flex justify-center gap-1">
                                    <button 
                                        onClick={() => onDetail(org)} 
                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" 
                                        title="Chi tiết"
                                    >
                                        <Eye size={18} />
                                    </button>
                                    <button 
                                        onClick={() => onEdit(org)} 
                                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors" 
                                        title="Sửa"
                                    >
                                        <Pencil size={18} />
                                    </button>
                                    <button 
                                        onClick={() => onDelete(org)} 
                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" 
                                        title="Xóa"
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