import { useEffect, useState } from "react";
import { UserApi } from "../../api/userApi";
import { useAuth } from "../../context/AuthContext";
function UserEditModal({ open, user, onClose, onSuccess }) {
    // 1. State cho form dựa trên logic của Profile
    const [formData, setFormData] = useState({
        username: "",
        fullname: "",
        email: "",
        phoneNumber: "",
        roleName: "USER",
        avatar: ""
    });
    const [loading, setLoading] = useState(false);
    const { hasRole } = useAuth(); // Lấy hàm kiểm tra quyền
    const isSuperAdmin = hasRole(["SUPER_ADMIN"]);
    const [avatarPreview, setAvatarPreview] = useState("");
    useEffect(() => {
        if (user) {
            const data = {
                username: user.username || "",
                fullname: user.fullname || "",
                email: user.email || "",
                phoneNumber: user.phoneNumber || "",
                roleName: user.roleName 
            };
            setFormData(data);
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append("username", formData.username);
            data.append("fullname", formData.fullname);
            data.append("email", formData.email);
            data.append("phoneNumber", formData.phoneNumber);
            // Lưu ý: Nếu backend của bạn yêu cầu @RequestBody UserUpdateRequest (JSON),
            // bạn không thể dùng FormData được. 
            // Logic này chỉ hoạt động nếu backend dùng @ModelAttribute hoặc @RequestParam.
            await UserApi.updateUser(user.id, data); 

            // Sau đó gọi updateRole nếu cần...
            if (formData.roleName !== user.roleName || user.roleName !== "ROLE_SUPER_ADMIN") {
                await UserApi.updateRole(user.id, { roleName: formData.roleName });
            }

            alert("Cập nhật thành công!");
            onSuccess();
            onClose();
        } catch (error) {
            alert("Cập nhật thất bại!");
        } finally {
            setLoading(false);
        }
    };
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl">
                <h3 className="font-bold text-xl mb-4">Chỉnh sửa người dùng</h3>
                
                <div className="space-y-3">
                    <input 
                        className="w-full border p-2 rounded" 
                        value={formData.username} 
                        disabled 
                        placeholder="Tên đăng nhập" 
                    />
                    <input 
                        className="w-full border p-2 rounded" 
                        value={formData.fullname} 
                        onChange={e => setFormData({...formData, fullname: e.target.value})} 
                        placeholder="Họ tên" 
                        required
                    />
                    <input 
                        className="w-full border p-2 rounded" 
                        value={formData.email} 
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                        placeholder="Email" 
                        type="email"
                        required
                    />
                    <input 
                        className="w-full border p-2 rounded" 
                        value={formData.phoneNumber} 
                        onChange={e => setFormData({...formData, phoneNumber: e.target.value})} 
                        placeholder="SĐT" 
                    />
                    <select 
                        className="w-full border p-2 rounded" 
                        value={formData.roleName} 
                        onChange={e => setFormData({...formData, roleName: e.target.value})}
                    >
                        <option value="USER">USER</option>
                        <option value="INSTRUCTOR">INSTRUCTOR</option>
                        
                        {/* Chỉ hiển thị tùy chọn ADMIN nếu người đang đăng nhập là SUPER_ADMIN */}
                        {isSuperAdmin && (
                            <option value="ADMIN">ADMIN</option>
                        )}
                    </select>
                </div>

                <div className="flex gap-2 mt-6">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        {loading ? "Đang lưu..." : "Lưu thay đổi"}
                    </button>
                    <button 
                        type="button" 
                        onClick={onClose} 
                        className="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300"
                    >
                        Hủy
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserEditModal;