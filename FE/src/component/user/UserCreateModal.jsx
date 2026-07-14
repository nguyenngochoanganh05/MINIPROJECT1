import { useState, useEffect } from "react";
import { UserApi } from "../../api/userApi";
import { OrganizationApi } from "../../api/organizationApi"; // Import API lấy danh sách tổ chức

const initialForm = {
    username: "",
    password: "",
    fullname: "",
    email: "",
    phoneNumber: "",
    roleName: "USER",
    organizationId: "" // Thêm trường này để lưu ID tổ chức
};

function UserCreateModal({ open, onClose, onSuccess }) {
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [organizations, setOrganizations] = useState([]); // State lưu danh sách org

    // Tải danh sách tổ chức khi mở modal
    useEffect(() => {
        if (open) {
            const fetchOrgs = async () => {
                try {
                    const res = await OrganizationApi.findAll("", 1, 100);
                    setOrganizations(res.items || res || []);
                } catch (err) {
                    console.error("Không thể tải danh sách tổ chức", err);
                }
            };
            fetchOrgs();
        }
    }, [open]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const validate = () => {
        if (!form.username.trim()) { alert("Tên tài khoản không được để trống"); return false; }
        if (!form.password.trim() || form.password.length < 6) { alert("Mật khẩu tối thiểu 6 ký tự"); return false; }
        if (!form.fullname.trim()) { alert("Họ tên không được để trống"); return false; }
        if (!form.email.trim()) { alert("Email không được để trống"); return false; }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        
        try {
            setLoading(true);
            // Xử lý logic gửi organizationId như trong Register
            const payload = {
                ...form,
                organizationId: form.organizationId ? parseInt(form.organizationId) : null
            };
            
            await UserApi.createUser(payload);
            alert("Tạo người dùng thành công.");
            setForm(initialForm);
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Không thể tạo người dùng.");
        } finally {
            setLoading(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
            <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-xl w-full max-w-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Tạo người dùng</h2>
                <div className="space-y-4">
                    <input name="username" value={form.username} onChange={handleChange} placeholder="Tên tài khoản" className="w-full border rounded-lg p-3" />
                    <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Mật khẩu" className="w-full border rounded-lg p-3" />
                    <input name="fullname" value={form.fullname} onChange={handleChange} placeholder="Họ tên" className="w-full border rounded-lg p-3" />
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full border rounded-lg p-3" />
                    <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="Số điện thoại" className="w-full border rounded-lg p-3" />
                    
                    {/* Dropdown chọn tổ chức */}
                    <select name="organizationId" value={form.organizationId} onChange={handleChange} className="w-full border rounded-lg p-3">
                        <option value="">Không thuộc tổ chức nào</option>
                        {organizations.map(org => (
                            <option key={org.id} value={org.id}>{org.name}</option>
                        ))}
                    </select>

                    <select name="roleName" value={form.roleName} onChange={handleChange} className="w-full border rounded-lg p-3">
                        <option value="USER">USER</option>
                        <option value="INSTRUCTOR">INSTRUCTOR</option>
                        <option value="ADMIN">ADMIN</option>
                    </select>
                </div>
                
                <div className="flex justify-end gap-3 mt-8">
                    <button type="button" onClick={onClose} className="px-5 py-2 rounded-lg bg-gray-200">Hủy</button>
                    <button disabled={loading} className="px-5 py-2 rounded-lg bg-blue-600 text-white disabled:opacity-50">
                        {loading ? "Đang tạo..." : "Tạo"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserCreateModal;