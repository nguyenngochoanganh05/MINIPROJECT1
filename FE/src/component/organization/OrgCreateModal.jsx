import { useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";
function OrganizationCreateModal({
    open,
    onClose,
    onSuccess,
}) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        phoneNumber: "",
        email: "",
    });
    if (!open) return null;
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };
    const validate = () => {
        if (!formData.name.trim()) {
            alert("Tên tổ chức không được để trống.");
            return false;
        }
        if (!formData.address.trim()) {
            alert("Địa chỉ không được để trống.");
            return false;
        }
        if (!formData.email.trim()) {
            alert("Email không được để trống.");
            return false;
        }
        return true;
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;
        try {
            setLoading(true);
            await OrganizationApi.create(formData);
            alert("Tạo tổ chức thành công.");
            setFormData({
                name: "",
                address: "",
                phoneNumber: "",
                email: "",
            });
            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            alert(
                error.response?.data?.message ||
                "Không thể tạo tổ chức."
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl w-full max-w-[650px] max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
                <div className="px-6 py-5 border-b">
                    <h2 className="text-xl font-bold">
                        Thêm tổ chức
                    </h2>
                </div>
                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-4"
                >
                    <div>
                        <label className="block mb-2 font-medium">
                            Tên tổ chức
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-2"
                            placeholder="Đại học Bách Khoa TP.HCM"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 font-medium">
                            Địa chỉ
                        </label>
                        <textarea
                            rows="3"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-2"
                            placeholder="268 Lý Thường Kiệt..."
                        />
                    </div>
                    <div>
                        <label className="block mb-2 font-medium">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-2"
                            placeholder="example@gmail.com"
                        />
                    </div>
                    <div>
                        <label className="block mb-2 font-medium">
                            Số điện thoại
                        </label>
                        <input
                            type="text"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-2"
                            placeholder="0901234567"
                        />
                    </div>
                    <div className="flex justify-end gap-3 pt-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
                        >
                            Hủy
                        </button>
                        <button
                            disabled={loading}
                            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            {loading
                                ? "Đang tạo..."
                                : "Tạo tổ chức"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
export default OrganizationCreateModal;