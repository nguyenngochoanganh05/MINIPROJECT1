import { useRef, useState, useEffect } from "react";
import { OrganizationFileApi } from "../../api/organizationApi";
import { useLanguage } from "../../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import { UploadCloud, RefreshCw } from "lucide-react"; // Đồng bộ Icon hệ thống

function OrganizationLogoUpload({ value, onChange, organizationId }) {
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống
    const inputRef = useRef();
    const [preview, setPreview] = useState(null);
    const [uploading, setUploading] = useState(false);

    // Load URL thực tế từ server khi có 'value' (fileName)
    useEffect(() => {
        const fetchImageUrl = async () => {
            if (value && !value.startsWith("blob:")) {
                try {
                    const response = await OrganizationFileApi.getLogo(value);
                    setPreview(response.data || response); // Cập nhật URL ảnh thật
                } catch (err) {
                    console.error("Không thể lấy logo:", err);
                }
            } else {
                setPreview(value);
            }
        };
        fetchImageUrl();
    }, [value]);

    const handleSelect = async (e) => {
        const file = e.target.files[0];
        if (!file || !organizationId) return;

        try {
            setUploading(true);
            // Preview ảnh tạm
            if (preview && preview.startsWith("blob:")) {
                URL.revokeObjectURL(preview);
            }
            const localUrl = URL.createObjectURL(file);
            setPreview(localUrl);
            
            // Upload ảnh lên server
            const response = await OrganizationFileApi.uploadLogo(organizationId, file);
            const fileKey = response.data?.data || response.data || response; 
            onChange(fileKey);
        } catch (err) {
            console.error(err);
            alert(t("uploadLogoError") || "Upload thất bại.");
            setPreview(value); // Reset về ảnh cũ
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col items-center gap-4 p-4 bg-slate-50/50 dark:bg-[#0f172a]/20 border border-slate-100 dark:border-slate-800/60 rounded-2xl w-full max-w-xs mx-auto">
            {/* Vùng hiển thị Avatar / Logo Circle */}
            <div className="relative group">
                <img
                    src={preview || "https://placehold.co/180x180?text=Logo"}
                    className="w-36 h-36 rounded-full border-2 border-slate-200 dark:border-slate-700 object-cover shadow-md bg-white dark:bg-[#0f172a] transition group-hover:opacity-90"
                    alt="Organization Avatar"
                />
                {uploading && (
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-xs">
                        <RefreshCw className="text-white animate-spin animate-duration-1000" size={24} />
                    </div>
                )}
            </div>

            {/* Nút hành động Upload */}
            <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current.click()}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl text-white transition shadow-sm cursor-pointer active:scale-98 ${
                    uploading 
                        ? "bg-slate-400 dark:bg-slate-700 cursor-not-allowed" 
                        : "bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 shadow-blue-500/10"
                }`}
            >
                <UploadCloud size={16} />
                {uploading ? (t("uploadingLogo") || "Đang upload...") : (t("changeLogo") || "Thay logo")}
            </button>

            {/* Input File ẩn điều hướng hệ thống */}
            <input
                hidden
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={handleSelect}
            />
        </div>
    );
}

export default OrganizationLogoUpload;