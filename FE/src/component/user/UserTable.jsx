import Loading from "../common/Loading";
import EmptyState from "../common/EmptyState";
import RoleBadge from "../common/RoleBadge";
import AvatarCell from "../common/AvatarCell";
import { Eye, Pencil, Trash2, BookOpen } from "lucide-react"; // 1. Thêm BookOpen vào import

function UserTable({ users, loading, onDetail, onEdit, onDelete, onViewCourses }) { // 2. Thêm prop onViewCourses
    if (loading) return <Loading />;
    if (!users || users.length === 0) return <EmptyState message="Không tìm thấy người dùng." />;

    return (
        <div className="overflow-x-auto bg-white rounded-xl shadow border">
            <table className="min-w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Avatar</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Username</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Họ tên</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">Email</th>
                        <th className="px-5 py-4 text-left text-sm font-semibold text-gray-700">SĐT</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Role</th>
                        <th className="px-5 py-4 text-center text-sm font-semibold text-gray-700">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                    {users.map(user => (
                        <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                            <td className="px-5 py-4 text-sm text-gray-600">{user.id}</td>
                            <td className="px-5 py-4">
                                <AvatarCell fileName={user.avatar} username={user.username} size="w-10 h-10" />
                            </td>
                            <td className="px-5 py-4 text-sm font-medium text-gray-900">{user.username}</td>
                            <td className="px-5 py-4 text-sm text-gray-600">{user.fullname}</td>
                            <td className="px-5 py-4 text-sm text-gray-600">{user.email}</td>
                            <td className="px-5 py-4 text-sm text-gray-600">{user.phoneNumber || "-"}</td>
                            <td className="px-5 py-4 text-center">
                                <RoleBadge role={user.roleName} />
                            </td>
                            <td className="px-5 py-4">
                                <div className="flex justify-center gap-1">
                                    {/* Nút mới: Xem khóa học */}
                                    <button 
                                        onClick={() => onViewCourses(user)}
                                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                        title="Khóa học"
                                    >
                                        <BookOpen size={18} />
                                    </button>
                                    
                                    <button 
                                        onClick={() => onDetail(user)}
                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                        title="Chi tiết"
                                    >
                                        <Eye size={18} />
                                    </button>
                                    <button 
                                        onClick={() => onEdit(user)}
                                        className="p-2 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                                        title="Sửa"
                                    >
                                        <Pencil size={18} />
                                    </button>
                                    <button 
                                        onClick={() => onDelete(user)}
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

export default UserTable;