import { useEffect, useState } from "react";
import { UserApi } from "../../api/userApi";
import RoleBadge from "../common/RoleBadge";
import AvatarCell from "../common/AvatarCell";
import { useAuth } from "../../context/AuthContext";
function UserDetailModal({ open, userId, onClose }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    const [changing, setChanging] = useState(false);
    
    const [resetForm, setResetForm] = useState({
        actorId: "", 
        targetId: userId,
        newPassword: ""
    });

    useEffect(() => {
        if (!open || !userId) return;

        // Lấy đúng ID từ object "user" trong localStorage
        const storedUser = localStorage.getItem("user");
        let adminId = "";
        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);
                adminId = parsed.id || "";
            } catch (e) { console.error("Lỗi parse user:", e); }
        }

        setResetForm({
            actorId: adminId,
            targetId: userId,
            newPassword: ""
        });

        fetchUser();
    }, [open, userId]);

    const fetchUser = async () => {
        try {
            setLoading(true);
            const response = await UserApi.getUserById(userId);
            setUser(response.data || response); 
        } catch (error) {
            console.error(error);
            alert("Không tải được thông tin người dùng.");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        if (!resetForm.newPassword || resetForm.newPassword.length < 6) {
            return alert("Mật khẩu mới phải tối thiểu 6 ký tự.");
        }
        // Kiểm tra lại sau khi đã fix logic lấy ID
        if (!resetForm.actorId) {
            return alert("Không tìm thấy ID Admin. Vui lòng đăng nhập lại.");
        }

        try {
            setChanging(true);
            await UserApi.forgotPass(resetForm);
            alert("Reset mật khẩu thành công!");
            setResetForm(prev => ({ ...prev, newPassword: "" }));
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Không thể reset mật khẩu.");
        } finally {
            setChanging(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                    <h2 className="text-xl font-bold">Chi tiết người dùng</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-black text-xl">✕</button>
                </div>

                {loading ? (
                    <div className="text-center py-10">Đang tải...</div>
                ) : user && (
                    <>
                        {/* Thông tin User */}
                        <div className="flex flex-col items-center">
                            <AvatarCell fileName={user.avatar} username={user.username} size="w-24 h-24" />
                            <h3 className="text-xl font-bold mt-3">{user.fullname}</h3>
                            <p className="text-gray-500 text-sm">@{user.username}</p>
                            <div className="mt-2"><RoleBadge role={user.roleName} /></div>
                        </div>

                        <div className="mt-6 space-y-3 text-sm bg-gray-50 p-4 rounded-lg">
                            <div className="grid grid-cols-2">
                                <span className="font-semibold text-gray-600">ID:</span> <span>{user.id}</span>
                            </div>
                            <div className="grid grid-cols-2">
                                <span className="font-semibold text-gray-600">Email:</span> <span>{user.email}</span>
                            </div>
                            <div className="grid grid-cols-2">
                                <span className="font-semibold text-gray-600">SĐT:</span> <span>{user.phoneNumber || "Chưa cập nhật"}</span>
                            </div>
                            <div className="grid grid-cols-2">
                                <span className="font-semibold text-gray-600">Tổ chức:</span> <span>{user.organizationName || "Không"}</span>
                            </div>
                            <div className="grid grid-cols-2">
                                <span className="font-semibold text-gray-600">Trạng thái:</span> <span>{user.status}</span>
                            </div>
                        </div>

                        <div className="mt-8 border-t pt-6">
                            <h3 className="font-bold mb-3">Reset mật khẩu</h3>
                            <input
                                type="password"
                                placeholder="Nhập mật khẩu mới"
                                value={resetForm.newPassword}
                                onChange={(e) => setResetForm(prev => ({ ...prev, newPassword: e.target.value }))}
                                className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                onClick={handleResetPassword}
                                disabled={changing}
                                className="w-full mt-4 bg-blue-600 text-white rounded-lg py-2.5 hover:bg-blue-700 disabled:opacity-50 font-medium"
                            >
                                {changing ? "Đang cập nhật..." : "Reset mật khẩu"}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default UserDetailModal;