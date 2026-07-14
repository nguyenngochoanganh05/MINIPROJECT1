import { useRef, useState, useEffect } from "react";
import { OrganizationFileApi } from "../../api/organizationApi";

function OrganizationLogoUpload({ value, onChange, organizationId }) {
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
            // Giả sử API trả về { data: "tên_file.png" }
            const fileKey = response.data?.data || response.data || response; 
            onChange(fileKey);
        } catch (err) {
            console.error(err);
            alert("Upload thất bại.");
            setPreview(value); // Reset về ảnh cũ
        } finally {
            setUploading(false);
        }
    };
    return (
        <div className="flex flex-col items-center gap-4">
            <img
                src={preview || "https://placehold.co/180x180?text=Logo"}
                className="w-40 h-40 rounded-full border object-cover shadow-sm"
                alt="logo"
            />
            <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current.click()}
                className={`px-5 py-2 rounded-lg text-white transition ${
                    uploading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
                }`}
            >
                {uploading ? "Đang upload..." : "Thay logo"}
            </button>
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