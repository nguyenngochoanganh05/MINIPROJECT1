import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { FileApi } from "../api/FileApi";
import { UserApi } from "../api/UserApi";
import { NotifyApi } from "../api/notificationApi"; // Đảm bảo đúng đường dẫn tệp API của bạn
import { FiBell } from "react-icons/fi";

function Header() {
    const navigate = useNavigate();
    const { user, logout, hasRole } = useAuth(); 
    const [avatarUrl, setAvatarUrl] = useState(null);
    const [notificationCount, setNotificationCount] = useState(0); // Khởi tạo ban đầu bằng 0

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    // 1. LOGIC FETCH AVATAR
    useEffect(() => {
        if (!user) {
            setAvatarUrl(null);
            return;
        }
        const getAvatar = async () => {
            try {
                const userRes = await UserApi.getMyProfile();
                if (!userRes || (!userRes.data && !userRes.avatar)) {
                    return;
                }
                const data = userRes.data || userRes;
                if (data?.avatar) {
                    const res = await FileApi.getPrivateFileUrl(data.avatar);
                    const url = res?.data?.data || res?.data || res;
                    setAvatarUrl(url);
                }
            } catch (err) {
                console.error("Lỗi lấy avatar:", err);
                setAvatarUrl(null);
            }
        };
        getAvatar();
    }, [user]);

    // 2. LOGIC FETCH VÀ ĐẾM SỐ THÔNG BÁO CHƯA ĐỌC TỪ BACKEND
    useEffect(() => {
        const loadNotifications = async () => {
            try {
                if (!user?.id) return;
                
                // Gọi API lấy danh sách (lấy trang 1, kích thước lớn để đếm trọn vẹn)
                const response = await NotifyApi.getById(user.id, 1, 100);
                const notifyList = response?.items || response?.data?.items || [];
                
                // Đếm số lượng thông báo chưa đọc dựa trên trường `read` hoặc `isRead`
                const unreadCount = notifyList.filter(
                    (n) => !(n.read ?? n.isRead ?? false)
                ).length;

                setNotificationCount(unreadCount);
            } catch (e) {
                console.error("Lỗi lấy số thông báo chưa đọc ở Header:", e);
                setNotificationCount(0);
            }
        };

        if (user) {
            loadNotifications();
            
            // Thiết lập cơ chế polling (cứ mỗi 30 giây tự động check thông báo mới 1 lần nếu muốn realtime hơn)
            const interval = setInterval(loadNotifications, 30000);
            return () => clearInterval(interval);
        }
    }, [user]);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="font-bold text-xl text-blue-600">
                        EduPlatform
                    </Link>

                    {/* Menu chính */}
                    <nav className="flex gap-8">
                        <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">Trang chủ</Link>
                        
                        {user && hasRole(["INSTRUCTOR", "ADMIN", "SUPER_ADMIN"]) && (
                            <Link to="/course-dashboard" className="font-medium text-blue-600 hover:text-blue-800">
                                Quản lý khóa học
                            </Link>
                        )}
                        
                        {user && hasRole(["ADMIN", "SUPER_ADMIN"]) && (
                            <Link to="/user-dashboard" className="font-medium text-blue-600 hover:text-blue-800">
                                Quản lý người dùng
                            </Link>
                        )}
                        {user && hasRole(["SUPER_ADMIN"]) && (
                            <Link to="/organization-dashboard" className="font-medium text-blue-600 hover:text-blue-800">
                                Quản lý tổ chức
                            </Link>
                        )}
                    </nav>

                    {/* Khu vực Đăng nhập / Đăng xuất */}
                    <div className="flex items-center gap-4">
                        {!user ? (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-blue-600 font-medium">Đăng nhập</Link>
                                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                                    Đăng ký
                                </Link>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link
                                    to="/notifications"
                                    className="relative p-2 rounded-full hover:bg-gray-100 transition"
                                >
                                    <FiBell className="text-2xl text-gray-700 hover:text-blue-600" />

                                    {notificationCount > 0 && (
                                        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white rounded-full text-[10px] min-w-[18px] h-[18px] flex items-center justify-center font-bold px-1 animate-pulse">
                                            {notificationCount}
                                        </span>
                                    )}
                                </Link>
                                <Link to="/me" className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition-colors font-medium">
                                    <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center border border-gray-200">
                                        {avatarUrl ? (
                                            <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                                {user?.username?.charAt(0)?.toUpperCase()}
                                            </div>
                                        )}
                                    </div>
                                    <span>Xin chào, <strong className="font-bold">{user.username}</strong></span>
                                </Link>
                                
                                <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors text-sm">
                                    Đăng xuất
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;