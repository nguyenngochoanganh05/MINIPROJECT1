import { useState, useEffect } from "react";
import { UserApi } from "../../api/userApi";
import { OrganizationApi } from "../../api/organizationApi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Đường dẫn Hook dịch thuật đa ngôn ngữ
import { X } from "lucide-react"; // Icon đóng modal đồng bộ hệ thống

const initialForm = {
    username: "",
    password: "",
    fullname: "",
    email: "",
    phoneNumber: "",
    organizationId: ""
};

function UserCreateModal({ open, onClose, onSuccess }) {
    const { t } = useLanguage(); // 🌟 Khởi tạo hook đa ngôn ngữ
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [organizations, setOrganizations] = useState([]);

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
        if (!form.username.trim()) { 
            alert(t("usernameRequiredError") || "Tên tài khoản không được để trống"); 
            return false; 
        }
        if (!form.password.trim() || form.password.length < 6) { 
            alert(t("passwordLengthError") || "Mật khẩu tối thiểu 6 ký tự"); 
            return false; 
        }
        if (!form.fullname.trim()) { 
            alert(t("fullNameRequiredError") || "Họ tên không được để trống"); 
            return false; 
        }
        if (!form.email.trim()) { 
            alert(t("emailRequiredError") || "Email không được để trống"); 
            return false; 
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        
        try {
            setLoading(true);
            const payload = {
                ...form,
                organizationId: form.organizationId ? parseInt(form.organizationId) : null
            };
            
            await UserApi.createUser(payload);
            alert(t("createUserSuccess") || "Tạo người dùng thành công.");
            setForm(initialForm);
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || t("createUserFailed") || "Không thể tạo người dùng.");
        } finally {
            setLoading(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 dark:bg-black/80 flex justify-center items-center z-50 p-4 transition-opacity duration-200">
            <form 
                onSubmit={handleSubmit} 
                className="bg-white dark:bg-[#151f32] rounded-xl shadow-xl w-full max-w-lg border border-slate-100 dark:border-slate-800/60 overflow-hidden transition-colors duration-200 animate-in fade-in zoom-in-95 duration-150 flex flex-col"
            >
                {/* Modal Header */}
                <div className="p-6 border-b border-gray-100 dark:border-slate-800/80 flex justify-between items-center bg-white dark:bg-[#151f32] transition-colors duration-200">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                        {t("addUser") || "Tạo người dùng"}
                    </h2>
                    <button 
                        type="button"
                        onClick={onClose} 
                        className="p-1.5 text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300 rounded-xl hover:bg-slate-100 dark:hover:bg-[#0f172a]/60 transition cursor-pointer"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto bg-white dark:bg-[#151f32] transition-colors duration-200">
                    <div>
                        <input 
                            name="username" 
                            value={form.username} 
                            onChange={handleChange} 
                            placeholder={t("username") || "Tên tài khoản"} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                        />
                    </div>
                    <div>
                        <input 
                            type="password" 
                            name="password" 
                            value={form.password} 
                            onChange={handleChange} 
                            placeholder={t("password") || "Mật khẩu"} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                        />
                    </div>
                    <div>
                        <input 
                            name="fullname" 
                            value={form.fullname} 
                            onChange={handleChange} 
                            placeholder={t("fullName") || "Họ tên"} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                        />
                    </div>
                    <div>
                        <input 
                            type="email" 
                            name="email" 
                            value={form.email} 
                            onChange={handleChange} 
                            placeholder="Email" 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                        />
                    </div>
                    <div>
                        <input 
                            name="phoneNumber" 
                            value={form.phoneNumber} 
                            onChange={handleChange} 
                            placeholder={t("phoneNumber") || "Số điện thoại"} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                        />
                    </div>
                    
                    {/* Dropdown chọn tổ chức */}
                    <div>
                        <select 
                            name="organizationId" 
                            value={form.organizationId} 
                            onChange={handleChange} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-700 dark:text-slate-300 rounded-xl p-3 text-sm font-medium outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer transition"
                        >
                            <option value="">{t("noOrganization") || "Không thuộc tổ chức nào"}</option>
                            {organizations.map(org => (
                                <option key={org.id} value={org.id}>{org.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                
                {/* Modal Footer */}
                <div className="p-4 border-t border-gray-100 dark:border-slate-800/80 bg-gray-50 dark:bg-[#0f172a]/30 flex justify-end gap-3 transition-colors duration-200">
                    <button 
                        type="button" 
                        onClick={onClose} 
                        className="px-5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-[#0f172a]/60 active:scale-98 transition disabled:opacity-50 cursor-pointer text-center"
                    >
                        {t("cancel") || "Hủy"}
                    </button>
                    <button 
                        disabled={loading} 
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-xl font-semibold text-sm shadow-sm transition active:scale-98 cursor-pointer disabled:opacity-50"
                    >
                        {loading ? (t("creating") || "Đang tạo...") : (t("create") || "Tạo")}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default UserCreateModal;