import Loading from "../common/Loading";
import EmptyState from "../common/EmptyState";
import RoleBadge from "../common/RoleBadge";
import AvatarCell from "../common/AvatarCell";
import { Eye, Pencil, Trash2, BookOpen, ArrowUp, ArrowDown, ArrowUpDown } from "lucide-react"; 
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật hệ thống

function UserTable({ 
    users, 
    loading, 
    onDetail, 
    onEdit, 
    onDelete, 
    onViewCourses,
    sortCriteria = ["id,desc"],
    onSortChange,
    onPageChange
}) { 
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    
    const handleHeaderClick = (field) => {
        if (!onSortChange) return;

        const currentSort = sortCriteria.find(s => s.startsWith(field));

        if (!currentSort) {
            onSortChange([`${field},desc`]);
        } else {
            const direction = currentSort.split(",")[1];
            if (direction === "desc") {
                onSortChange([`${field},asc`]);
            } else if (direction === "asc") {
                onSortChange(["id,desc"]);
            }
        }
        if (onPageChange) onPageChange(1);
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

    if (loading) return <Loading />;
    if (!users || users.length === 0) {
        return <EmptyState description={t("noUsersFound") || "Không tìm thấy người dùng phù hợp."} />;
    }

    return (
        <div className="overflow-x-auto bg-white dark:bg-[#151f32] rounded-2xl shadow-sm border border-slate-200/90 dark:border-slate-800 transition-colors duration-200">
            <table className="min-w-full border-collapse table-fixed">
                <thead className="bg-slate-50 dark:bg-[#0f172a]/40 border-b border-slate-200 dark:border-slate-800 select-none text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider transition-colors duration-200">
                    <tr>
                        <th className="px-5 py-4 text-left w-16">ID</th>
                        <th className="px-5 py-4 text-left w-20">{t("avatar") || "Avatar"}</th>
                        
                        {/* CỘT USERNAME */}
                        <th 
                            onClick={() => handleHeaderClick("username")}
                            className="px-5 py-4 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group"
                        >
                            <div className="flex items-center text-slate-500 dark:text-slate-400">
                                Username {renderSortIcon("username")}
                            </div>
                        </th>
                        
                        {/* CỘT HỌ TÊN */}
                        <th 
                            onClick={() => handleHeaderClick("fullname")}
                            className="px-5 py-4 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group"
                        >
                            <div className="flex items-center text-slate-500 dark:text-slate-400">
                                {t("thStudent") || "Học viên"} {renderSortIcon("fullname")}
                            </div>
                        </th>
                        
                        {/* CỘT EMAIL */}
                        <th 
                            onClick={() => handleHeaderClick("email")}
                            className="px-5 py-4 text-left cursor-pointer hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition-colors group w-[240px]"
                        >
                            <div className="flex items-center text-slate-500 dark:text-slate-400">
                                Email {renderSortIcon("email")}
                            </div>
                        </th>
                        
                        <th className="px-5 py-4 text-left w-36">{t("phoneNumber") || "SĐT"}</th>
                        <th className="px-5 py-4 text-center w-36">Role</th>
                        <th className="px-5 py-4 text-center w-48">{t("thActions") || "Thao tác"}</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-sm text-slate-600 dark:text-slate-300 transition-colors duration-200">
                    {users.map(user => (
                        <tr key={user.id} className="hover:bg-slate-50/40 dark:hover:bg-[#0f172a]/20 transition-colors duration-150">
                            <td className="px-5 py-4 text-xs font-medium text-slate-400 dark:text-slate-500">{user.id}</td>
                            <td className="px-5 py-4">
                                <AvatarCell fileName={user.avatar} username={user.username} size="w-9 h-10" />
                            </td>
                            <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white truncate">{user.username}</td>
                            <td className="px-5 py-4 font-medium text-slate-700 dark:text-slate-200 truncate">{user.fullname}</td>
                            <td className="px-5 py-4 text-slate-500 dark:text-slate-400 truncate">{user.email}</td>
                            <td className="px-5 py-4 text-slate-500 dark:text-slate-400">{user.phoneNumber || "—"}</td>
                            <td className="px-5 py-4 text-center">
                                <RoleBadge role={user.roleName} />
                            </td>
                            <td className="px-5 py-4">
                                <div className="flex justify-center items-center gap-0.5">
                                    <button 
                                        onClick={() => onViewCourses(user)}
                                        className="p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-xl transition-all cursor-pointer"
                                        title={t("viewEnrolledCourses") || "Xem khóa học đăng ký"}
                                    >
                                        <BookOpen size={17} />
                                    </button>
                                    
                                    <button 
                                        onClick={() => onDetail(user)}
                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-xl transition-all cursor-pointer"
                                        title={t("accountDetail") || "Chi tiết tài khoản"}
                                    >
                                        <Eye size={17} />
                                    </button>
                                    <button 
                                        onClick={() => onEdit(user)}
                                        className="p-2 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-500/10 rounded-xl transition-all cursor-pointer"
                                        title={t("editCourse") || "Chỉnh sửa"}
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button 
                                        onClick={() => onDelete(user)}
                                        className="p-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-xl transition-all cursor-pointer"
                                        title={t("deleteCourseTitle") || "Xóa tài khoản"}
                                    >
                                        <Trash2 size={16} />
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