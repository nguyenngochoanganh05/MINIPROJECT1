import { useEffect, useState } from "react";
import { FileApi } from "../../api/FileApi";

const DEFAULT_AVATAR = "https://ui-avatars.com/api/?background=2563eb&color=fff&name=User";

function AvatarCell({ fileName, username, size = "w-12 h-12" }) {
    const [avatarUrl, setAvatarUrl] = useState(null);

    useEffect(() => {
        if (!fileName) return;

        const fetchAvatar = async () => {
            try {
                const res = await FileApi.getPrivateFileUrl(fileName);
                setAvatarUrl(res.data?.data || res.data);
            } catch (err) {
                console.error("Lỗi lấy avatar cho " + username, err);
            }
        };
        fetchAvatar();
    }, [fileName, username]);

    return (
        <img
            src={avatarUrl || DEFAULT_AVATAR}
            alt={username}
            className={`${size} rounded-full object-cover border border-gray-200`}
        />
    );
}

export default AvatarCell;