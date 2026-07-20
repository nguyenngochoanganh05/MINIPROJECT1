import { useEffect, useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";
import OrganizationLogoUpload from "./LogoUpload";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import { X } from "lucide-react"; // Icon đóng modal chuẩn UI

function OrganizationEditModal({ open, organization, onClose, onSuccess }) {
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        email: "",
        phoneNumber: "",
        logo: "",
    });

    useEffect(() => {
        if (organization) {
            setFormData({
                name: organization.name || "",
                address: organization.address || "",
                email: organization.email || "",
                phoneNumber: organization.phoneNumber || "",
                logo: organization.logo || ""
            });
        }
    }, [organization]);

    if (!open || !organization) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Form Validation sử dụng ngôn ngữ động
        if (!formData.name.trim() || !formData.email.trim()) {
            alert(t("validationNameEmailRequired") || "Tên và Email không được để trống.");
            return;
        }

        try {
            setLoading(true);
            await OrganizationApi.update(organization.id, formData);
            
            alert(t("updateOrgSuccess") || "Cập nhật thành công.");
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            const errorMsg = error.response?.data?.message || t("updateOrgError") || "Không thể cập nhật tổ chức.";
            alert(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            {/* Vùng bấm ra ngoài để đóng modal */}
            <div className="absolute inset-0" onClick={onClose} />

            {/* Container chính của Modal */}
            <div className="bg-white dark:bg-[#151f32] rounded-2xl w-full max-w-[650px] max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col transform scale-100 transition-all duration-300 dark:border dark:border-slate-800 animate-zoom-in">
                
                {/* Header Modal */}
                <div className="border-b border-slate-100 dark:border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-50/50 dark:bg-[#0f172a]/30">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {t("editOrgTitle") || "Chỉnh sửa tổ chức"}
                    </h2>
                    <button 
                        onClick={onClose}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>
                
                {/* Form Nội dung cuộn được nếu vượt quá chiều cao */}
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-4 text-slate-700 dark:text-slate-300">
                    
                    {/* Upload & Quản lý Logo */}
                    <OrganizationLogoUpload
                        value={formData.logo}
                        organizationId={organization.id} 
                        onChange={(logoKey) => setFormData(prev => ({ ...prev, logo: logoKey }))}
                    />

                    {/* Trường nhập Tên tổ chức */}
                    <div>
                        <label className="block mb-1.5 font-semibold text-sm text-slate-700 dark:text-slate-300">
                            {t("organizationName") || "Tên tổ chức"} <span className="text-rose-500">*</span>
                        </label>
                        <input 
                            type="text" 
                            name="name" 
                            value={formData.name} 
                            onChange={handleChange} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" 
                        />
                    </div>
                    
                    {/* Trường nhập Địa chỉ */}
                    <div>
                        <label className="block mb-1.5 font-semibold text-sm text-slate-700 dark:text-slate-300">
                            {t("addressLabel") || "Địa chỉ"}
                        </label>
                        <textarea 
                            rows={3} 
                            name="address" 
                            value={formData.address} 
                            onChange={handleChange} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition resize-none" 
                        />
                    </div>

                    {/* Trường nhập Email */}
                    <div>
                        <label className="block mb-1.5 font-semibold text-sm text-slate-700 dark:text-slate-300">
                            {t("emailLabel") || "Email"} <span className="text-rose-500">*</span>
                        </label>
                        <input 
                            type="email" 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" 
                        />
                    </div>

                    {/* Trường nhập Số điện thoại */}
                    <div>
                        <label className="block mb-1.5 font-semibold text-sm text-slate-700 dark:text-slate-300">
                            {t("phoneLabel") || "Số điện thoại"}
                        </label>
                        <input 
                            type="text" 
                            name="phoneNumber" 
                            value={formData.phoneNumber} 
                            onChange={handleChange} 
                            className="w-full border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a]/50 text-slate-900 dark:text-slate-100 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition" 
                        />
                    </div>

                    {/* Thanh hành động chân trang */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                        <button 
                            type="button" 
                            onClick={onClose} 
                            className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
                        >
                            {t("cancel") || "Hủy"}
                        </button>
                        <button 
                            type="submit" 
                            disabled={loading} 
                            className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-blue-600 dark:bg-blue-600 text-white hover:bg-blue-700 dark:hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition cursor-pointer shadow-sm shadow-blue-500/10 active:scale-98 flex items-center justify-center min-w-[120px]"
                        >
                            {loading ? (t("updating") || "Đang lưu...") : (t("saveChanges") || "Lưu thay đổi")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default OrganizationEditModal;