import { useEffect, useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";
import { FileApi } from "../../api/fileApi";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import { X, Users, BookOpen } from "lucide-react"; // Đồng bộ Icon hệ thống

function OrganizationDetailModal({ open, organizationId, onClose }) {
    const navigate = useNavigate();
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống
    const [organization, setOrganization] = useState(null);
    const [loading, setLoading] = useState(false);
    const [logoUrl, setLogoUrl] = useState(null);

    useEffect(() => {
        if (!open || !organizationId) return;   
        const loadOrganization = async () => {
            try {
                setLoading(true);
                const response = await OrganizationApi.findById(organizationId);
                const data = response.data || response;
                setOrganization(data);

                if (data.logo) {
                    try {
                        const urlRes = await FileApi.getPublicFileUrl(data.logo);
                        setLogoUrl(urlRes.data || urlRes);
                    } catch (e) {
                        console.error("Lỗi lấy logo:", e);
                        setLogoUrl(null);
                    }
                }
            } catch (error) {
                console.error(error);
                alert(t("loadOrgDetailError") || "Không thể tải thông tin tổ chức.");
            } finally {
                setLoading(false);
            }
        };
        loadOrganization();
    }, [open, organizationId, t]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            {/* Vùng bóng tối phía sau để click đóng modal */}
            <div className="absolute inset-0" onClick={onClose} />

            {/* Container chính */}
            <div className="bg-white dark:bg-[#151f32] rounded-2xl w-full max-w-[650px] max-h-[90vh] overflow-hidden relative shadow-2xl flex flex-col transform scale-100 transition-all duration-300 dark:border dark:border-slate-800 animate-zoom-in">
                
                {/* Header Modal */}
                <div className="border-b border-slate-100 dark:border-slate-800 px-6 py-4 flex justify-between items-center bg-slate-50/50 dark:bg-[#0f172a]/30">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {t("orgDetailTitle") || "Chi tiết tổ chức"}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors cursor-pointer"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Body Content */}
                <div className="flex-1 overflow-y-auto">
                    {loading ? (
                        <div className="p-10 text-center text-slate-500 dark:text-slate-400 font-medium">
                            {t("loading") || "Đang tải..."}
                        </div>
                    ) : organization ? (
                        <div className="p-6">
                            {/* Logo Wrapper */}
                            <div className="flex justify-center mb-8">
                                <img
                                    src={logoUrl || "https://placehold.co/180x180?text=Logo"}
                                    className="w-32 h-32 rounded-full border border-slate-200 dark:border-slate-700 object-cover shadow-sm bg-slate-50 dark:bg-[#0f172a]"
                                    alt="Organization Logo"
                                />
                            </div>

                            {/* Info Layout Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50/50 dark:bg-[#0f172a]/20 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                                <Info
                                    label="ID"
                                    value={organization.id}
                                />
                                <Info
                                    label={t("organizationName") || "Tên tổ chức"}
                                    value={organization.name}
                                />
                                <Info
                                    label={t("emailLabel") || "Email"}
                                    value={organization.email}
                                />
                                <Info
                                    label={t("phoneLabel") || "Số điện thoại"}
                                    value={organization.phoneNumber}
                                />
                                <div className="sm:col-span-2">
                                    <Info
                                        label={t("addressLabel") || "Địa chỉ"}
                                        value={organization.address}
                                    />
                                </div>
                                <Info
                                    label={t("createdAt") || "Ngày tạo"}
                                    value={formatDate(organization.createdAt)}
                                />
                                <Info
                                    label={t("updatedAt") || "Cập nhật"}
                                    value={formatDate(organization.updatedAt)}
                                />
                            </div>

                            {/* Điều hướng Quản lý Sub-modules */}
                            <div className="flex flex-col sm:flex-row gap-3 mt-8">
                                <button
                                    onClick={() => navigate(`/organization/${organization.id}/users`)}
                                    className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition shadow-sm cursor-pointer active:scale-98"
                                >
                                    <Users size={16} /> {t("manageUsers") || "Quản lý người dùng"}
                                </button>

                                <button
                                    onClick={() => navigate(`/organization/${organization.id}/courses`)}
                                    className="flex-1 inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-500 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition shadow-sm cursor-pointer active:scale-98"
                                >
                                    <BookOpen size={16} /> {t("manageCourses") || "Quản lý khóa học"}
                                </button>
                            </div>

                            {/* Cụm đóng hành động chính */}
                            <div className="flex justify-end mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                                <button
                                    onClick={onClose}
                                    className="px-6 py-2.5 text-sm font-semibold rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
                                >
                                    {t("closeWindow") || "Đóng"}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="p-10 text-center text-slate-500 dark:text-slate-400 font-medium">
                            {t("noDataAvailable") || "Không có dữ liệu."}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function Info({ label, value }) {
    return (
        <div className="space-y-1">
            <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {label}
            </div>
            <div className="font-semibold text-sm text-slate-800 dark:text-slate-200 break-words">
                {value || "-"}
            </div>
        </div>
    );
}

function formatDate(date) {
    if (!date) return "-";
    return new Date(date).toLocaleString("vi-VN");
}

export default OrganizationDetailModal;