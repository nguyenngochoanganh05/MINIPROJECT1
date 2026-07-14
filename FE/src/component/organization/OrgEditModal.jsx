import { useEffect, useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";
import OrganizationLogoUpload from "./LogoUpload";

function OrganizationEditModal({ open, organization, onClose, onSuccess }) {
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
        
        // Validate đơn giản
        if (!formData.name.trim() || !formData.email.trim()) {
            alert("Tên và Email không được để trống.");
            return;
        }

        try {
            setLoading(true);
            // Gửi dữ liệu cập nhật (bao gồm cả logo đã được update từ component con)
            await OrganizationApi.update(organization.id, formData);
            
            alert("Cập nhật thành công.");
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Không thể cập nhật tổ chức.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl w-full max-w-[650px] max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
                <div className="border-b px-6 py-4">
                    <h2 className="text-xl font-bold">Chỉnh sửa tổ chức</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Cập nhật logo bằng component con */}
                    <OrganizationLogoUpload
                        value={formData.logo}
                        organizationId={organization.id} // Truyền ID để gọi API upload
                        onChange={(logoKey) => setFormData(prev => ({ ...prev, logo: logoKey }))}
                    />

                    <div>
                        <label className="block mb-2 font-medium">Tên tổ chức</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                    </div>
                    
                    <div>
                        <label className="block mb-2 font-medium">Địa chỉ</label>
                        <textarea rows={3} name="address" value={formData.address} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Email</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Số điện thoại</label>
                        <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full border rounded-lg px-4 py-2" />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <button type="button" onClick={onClose} className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">Hủy</button>
                        <button type="submit" disabled={loading} className="px-5 py-2 rounded-lg bg-yellow-500 hover:bg-yellow-600 text-white">
                            {loading ? "Đang lưu..." : "Lưu thay đổi"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default OrganizationEditModal;