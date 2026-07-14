import { useEffect, useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";
import {FileApi} from "../../api/fileApi";
import OrgLogoCell from "../common/OrgLogoCell";
import { useNavigate } from "react-router-dom";
function OrganizationDetailModal({
    open,
    organizationId,
    onClose,
}) {
    const navigate = useNavigate();
    const [organization, setOrganization] = useState(null);
    const [loading, setLoading] = useState(false);
    const [logoUrl, setLogoUrl] = useState(null); // State riêng cho URL logo
    useEffect(() => {
        if (!open || !organizationId) return;   
        const loadOrganization = async () => {
            try {
                setLoading(true);
                const response = await OrganizationApi.findById(organizationId);
                const data = response.data || response;
                setOrganization(data);

                // Nếu có logo, lấy URL công khai
                if (data.logo) {
                    try {
                        // Sửa từ getPublicUrl thành getPublicFileUrl
                        const urlRes = await FileApi.getPublicFileUrl(data.logo);
                        // Kiểm tra cấu trúc trả về, thường là urlRes.data hoặc urlRes trực tiếp
                        setLogoUrl(urlRes.data || urlRes);
                    } catch (e) {
                        console.error("Lỗi lấy logo:", e);
                        setLogoUrl(null);
                    }
                }
            } catch (error) {
                console.error(error);
                alert("Không thể tải thông tin tổ chức.");
            } finally {
                setLoading(false);
            }
        };
        loadOrganization();
    }, [open, organizationId]);

    if (!open) return null;
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl w-full max-w-[650px] max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
                <div className="border-b px-6 py-4 flex justify-between items-center">
                    <h2 className="text-2xl font-bold">
                        Chi tiết tổ chức
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-500 text-xl"
                    >
                        ✕
                    </button>
                </div>

                {loading ? (
                    <div className="p-10 text-center">Đang tải...</div>
                ) : organization ? (
                    <div className="p-6">
                        <div className="flex justify-center mb-8">
                            <img
                                src={logoUrl || "https://placehold.co/180x180?text=Logo"}
                                className="w-36 h-36 rounded-full border object-cover shadow"
                                alt="logo"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-5">
                            <Info
                                label="ID"
                                value={organization.id}
                            />
                            <Info
                                label="Tên tổ chức"
                                value={organization.name}
                            />
                            <Info
                                label="Email"
                                value={organization.email}
                            />
                            <Info
                                label="Số điện thoại"
                                value={
                                    organization.phoneNumber
                                }
                            />
                            <div className="col-span-2">
                                <Info
                                    label="Địa chỉ"
                                    value={
                                        organization.address
                                    }
                             />
                            </div>
                            <Info
                                label="Ngày tạo"
                                value={formatDate(
                                    organization.createdAt
                                )}
                            />
                            <Info
                                label="Cập nhật"
                                value={formatDate(
                                    organization.updatedAt
                                )}
                            />
                        </div>
                        <div className="flex gap-4 mt-8">
                            <button
                                onClick={() =>
                                    navigate(`/organization/${organization.id}/users`)
                                }
                                className="
                                    flex-1
                                    bg-green-600
                                    text-white
                                    py-2
                                    rounded-lg
                                "
                            >
                                Quản lý người dùng
                            </button>

                            <button
                                onClick={() =>
                                    navigate(`/organization/${organization.id}/courses`)
                                }
                                className="
                                    flex-1
                                    bg-indigo-600
                                    text-white
                                    py-2
                                    rounded-lg
                                "
                            >
                                Quản lý khóa học
                            </button>

                        </div>
                        <div className="flex justify-end mt-8">
                            <button
                                onClick={onClose}
                                className="
                                    px-6
                                    py-2
                                    rounded-lg
                                    bg-gray-200
                                    hover:bg-gray-300
                            "
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                    
                ) : (
                    <div className="p-10 text-center">
                        Không có dữ liệu.
                    </div>
                )}
            </div>
        </div>
    );
}
function Info({
    label,
    value,
}) {
    return (
        <div>
            <div className="text-sm text-gray-500">
                {label}
            </div>
            <div className="font-semibold mt-1">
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