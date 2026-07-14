import { useEffect, useState } from "react";
import { OrganizationUserApi } from "../../api/organizationApi";
import Pagination from "../common/Pagination";

function UserListModal({ orgId, onClose }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({ page: 1, totalPages: 1 });

    const fetchUsers = async (pageNumber) => {
        try {
            setLoading(true);
            const res = await OrganizationUserApi.getOrgUsers(orgId, "", pageNumber, 5);
            setUsers(res.items || []);
            setPaging({
                page: res.page,
                totalPages: res.totalPages
            });
        } catch (err) {
            console.error(err);
            alert("Không thể tải danh sách người dùng.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers(page);
    }, [orgId, page]);

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
                    <h2 className="text-xl font-bold text-gray-800">Danh sách người dùng</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-500 text-2xl transition">×</button>
                </div>
                
                {/* Body */}
                <div className="p-6">
                    {loading ? (
                        <div className="text-center py-10">Đang tải...</div>
                    ) : (
                        <>
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                                    <tr>
                                        <th className="p-4">ID</th>
                                        <th className="p-4">Username</th>
                                        <th className="p-4">Họ tên</th>
                                        <th className="p-4">Email</th>
                                        <th className="p-4">Số ĐT</th>
                                        <th className="p-4">Vai trò</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {users.map(u => (
                                        <tr key={u.id} className="hover:bg-gray-50 text-sm transition">
                                            <td className="p-4 font-mono text-gray-500">{u.id}</td>
                                            <td className="p-4 font-semibold text-gray-900">{u.username}</td>
                                            <td className="p-4">{u.fullname}</td>
                                            <td className="p-4 text-gray-600">{u.email}</td>
                                            <td className="p-4 text-gray-600">{u.phoneNumber || "-"}</td>
                                            <td className="p-4">
                                                <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-[10px] font-bold uppercase">
                                                    {u.roleName?.replace("ROLE_", "")}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                            {/* Phân trang */}
                            <div className="mt-4">
                                <Pagination 
                                    currentPage={paging.page} 
                                    totalPages={paging.totalPages} 
                                    onPageChange={(p) => setPage(p)} 
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
export default UserListModal;