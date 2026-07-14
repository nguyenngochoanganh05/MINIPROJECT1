import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { FileApi } from "../api/FileApi";
import { UserApi } from "../api/UserApi";
import { FiBell } from "react-icons/fi";
function Header() {
    const navigate = useNavigate();
    const { user, logout, hasRole } = useAuth(); 
    const [avatarUrl, setAvatarUrl] = useState(null);
    const [notificationCount, setNotificationCount] = useState(3);
    const handleLogout = () => {
        logout();
        navigate("/");
    };
    useEffect(() => {
    // Chỉ fetch khi user đã đăng nhập
        if (!user) {
            setAvatarUrl(null);
            return;
        }
        const getAvatar = async () => {
            try {
                const userRes = await UserApi.getMyProfile();
                // THÊM KIỂM TRA Ở ĐÂY: Nếu không có userRes hoặc không có data thì dừng
                if (!userRes || (!userRes.data && !userRes.avatar)) {
                    return;
                }
                const data = userRes.data || userRes;
                if (data?.avatar) {
                    const res = await FileApi.getPrivateFileUrl(data.avatar);
                    // Kiểm tra res tồn tại trước khi lấy URL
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
    //useEffect(() => {
    //     const loadNotifications = async () => {
    //         try {
    //             // const res = await NotificationApi.getUnreadCount();
    //             // setNotificationCount(res.data);

    //             setNotificationCount(3); // demo
    //         } catch (e) {
    //             console.error(e);
    //         }
    //     };

    //     if (user) {
    //         loadNotifications();
    //     }
    // }, [user]);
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
                        
                        {/* Logic hasRole tự xử lý cả MẢNG và CHUỖI roleName */}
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
                                        <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full text-[10px] min-w-[18px] h-[18px] flex items-center justify-center font-bold">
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