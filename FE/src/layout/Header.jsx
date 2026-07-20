import { Link, NavLink, useNavigate } from "react-router-dom"; 
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext"; // 🌟 IMPORT CONTEXT NGÔN NGỮ
import { useTheme } from "../context/ThemeContext";       // 🌟 IMPORT CONTEXT THEME
import { useEffect, useState, useRef } from "react";
import { FileApi } from "../api/FileApi";
import { UserApi } from "../api/UserApi";
import { NotifyApi } from "../api/notificationApi"; 
import { connectMqtt, disconnectMqtt } from "../services/mqttClient"; 
import { FiBell } from "react-icons/fi";
import { X, Info, Settings, Globe, Sun, Moon, LogOut, User as UserIcon } from "lucide-react"; 

function Header() {
    const navigate = useNavigate();
    const dropdownRef = useRef(null);
    const { user, logout, hasRole, loading: authLoading } = useAuth(); 
    const { lang, setLang, t } = useLanguage(); // Hooks từ LanguageContext
    const { theme, toggleTheme } = useTheme();   // Hooks từ ThemeContext

    const [avatarUrl, setAvatarUrl] = useState(null);
    const [notificationCount, setNotificationCount] = useState(0); 
    const [activeToast, setActiveToast] = useState(null);
    
    // State quản lý ẩn hiện Dropdown Avatar
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        setDropdownOpen(false);
        disconnectMqtt(); 
        logout();
        navigate("/");
    };

    // LOGIC ĐÓNG DROP-BOX KHI CLICK RA NGOÀI VÙNG AVATAR
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // 1. LOGIC FETCH AVATAR
    useEffect(() => {
        if (!user) {
            setAvatarUrl(null);
            return;
        }
        const getAvatar = async () => {
            try {
                const userRes = await UserApi.getMyProfile();
                if (!userRes || (!userRes.data && !userRes.avatar)) return;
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

    // 2. LOGIC FETCH SỐ THÔNG BÁO VÀ MQTT REALTIME
    useEffect(() => {
        const loadNotifications = async () => {
            try {
                if (!user?.id) return;
                const response = await NotifyApi.getById(user.id, 1, 100);
                const notifyList = response?.items || response?.data?.items || [];
                const unreadCount = notifyList.filter(
                    (n) => !(n.read ?? n.isRead ?? false)
                ).length;
                setNotificationCount(unreadCount);
            } catch (e) {
                console.error("Lỗi lấy số thông báo chưa đọc:", e);
                setNotificationCount(0);
            }
        };

        if (user?.id) {
            loadNotifications(); 
            connectMqtt(user.id, (mqttData) => {
                console.log("[MQTT] Realtime data:", mqttData);
                setNotificationCount(prev => prev + 1);

                const toastTitle = mqttData.title || mqttData.notificationTitle || mqttData.subject || "Thông báo mới";
                const toastMessage = mqttData.message || mqttData.content || mqttData.body || mqttData.notificationContent || "Bạn có một thông báo mới trên hệ thống.";

                setActiveToast({
                    title: toastTitle,
                    message: toastMessage,
                    id: Date.now()
                });
            });
            
            const interval = setInterval(loadNotifications, 60000);
            return () => {
                clearInterval(interval);
                disconnectMqtt(); 
            };
        }
    }, [user]);

    useEffect(() => {
        if (activeToast) {
            const timer = setTimeout(() => {
                setActiveToast(null);
            }, 5000);
            return () => clearTimeout(timer);
        }
    }, [activeToast]);

    const getMenuClassName = ({ isActive }) => 
        `text-sm font-semibold transition-all duration-200 ${
            isActive 
                ? "text-blue-600 dark:text-blue-400 font-extrabold scale-105" 
                : "text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium" 
        }`;

    return (
        // Thêm class dark:bg-slate-900 để đổi màu nền toàn Header khi kích hoạt giao diện tối
        <header className="sticky top-0 z-50 bg-white dark:bg-slate-950 shadow-sm border-b border-gray-200 dark:border-slate-800 transition-colors duration-200">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="font-bold text-xl text-blue-600 dark:text-blue-400">
                        EduPlatform
                    </Link>

                    {/* Menu chính - 🌟 ĐÃ ÁP DỤNG ĐA NGÔN NGỮ BẰNG t() */}
                    <nav className="flex gap-8 items-center">
                        <NavLink to="/" end className={getMenuClassName}>{t("navHome") || "Trang chủ"}</NavLink>
                        
                        {user && hasRole(["INSTRUCTOR", "ADMIN", "SUPER_ADMIN"]) && (
                            <NavLink to="/course-dashboard" className={getMenuClassName}>{t("navCourse") || "Quản lý khóa học"}</NavLink>
                        )}
                        
                        {user && hasRole(["ADMIN", "SUPER_ADMIN"]) && (
                            <NavLink to="/approval-center" className={getMenuClassName}>{t("navApproval") || "Trung tâm phê duyệt"}</NavLink>
                        )}
                        
                        {user && hasRole(["ADMIN", "SUPER_ADMIN"]) && (
                            <NavLink to="/user-dashboard" className={getMenuClassName}>{t("navUser") || "Quản lý người dùng"}</NavLink>
                        )}
                        {user && hasRole(["SUPER_ADMIN"]) && (
                            <NavLink to="/organization-dashboard" className={getMenuClassName}>{t("navOrg") || "Quản lý tổ chức"}</NavLink>
                        )}
                    </nav>

                    {/* Khu vực Auth Info */}
                    <div className="flex items-center gap-4">
                        {authLoading ? (
                            <div className="w-20 h-8 bg-slate-100 dark:bg-slate-800 rounded-lg animate-pulse"></div>
                        ) : !user ? (
                            <>
                                <NavLink to="/login" className={getMenuClassName}>{t("login") || "Đăng nhập"}</NavLink>
                                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                                    {t("register") || "Đăng ký"}
                                </Link>
                            </>
                        ) : (
                            <div className="flex items-center gap-4">
                                {/* Bell icon */}
                                <Link to="/notifications" className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition">
                                    <FiBell className="text-2xl text-gray-700 dark:text-slate-300 hover:text-blue-600" />
                                    {notificationCount > 0 && (
                                        <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white rounded-full text-[10px] min-w-4.5 h-4.5 flex items-center justify-center font-bold px-1">
                                            {notificationCount}
                                        </span>
                                    )}
                                </Link>
                                
                                {/* Avatar Dropdown */}
                                <div className="relative" ref={dropdownRef}>
                                    <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-2 focus:outline-none">
                                        <div className="w-9 h-9 rounded-full overflow-hidden flex items-center justify-center border border-gray-200 dark:border-slate-700">
                                            {avatarUrl ? <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">{user?.username?.charAt(0)?.toUpperCase()}</div>}
                                        </div>
                                    </button>

                                    {dropdownOpen && (
                                        <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-gray-100 dark:border-slate-800 py-2 text-slate-700 dark:text-slate-200 z-50">
                                            <div className="px-4 py-2.5 border-b border-gray-100 dark:border-slate-800">
                                                <p className="text-xs font-semibold text-gray-400 dark:text-slate-500">{t("dropLoginAs") || "Tài khoản đăng nhập"}</p>
                                                <p className="text-sm font-bold text-gray-900 dark:text-white truncate mt-0.5">{user.username}</p>
                                            </div>

                                            <Link to="/me" onClick={() => setDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                                <UserIcon size={16} className="text-gray-400" />
                                                <span>{t("dropProfile") || "Trang cá nhân"}</span>
                                            </Link>

                                            <div className="flex items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <Globe size={16} className="text-gray-400" />
                                                    <span>{t("dropLang") || "Ngôn ngữ"}</span>
                                                </div>
                                                <select value={lang} onChange={(e) => setLang(e.target.value)} className="p-1 border border-gray-200 dark:border-slate-700 rounded bg-white dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none">
                                                    <option value="vi">Tiếng Việt</option>
                                                    <option value="en">English</option>
                                                </select>
                                            </div>

                                            <button onClick={toggleTheme} className="w-full flex items-center justify-between px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors text-left">
                                                <div className="flex items-center gap-3">
                                                    {theme === "light" ? <Moon size={16} className="text-gray-400" /> : <Sun size={16} className="text-amber-500" />}
                                                    <span>{t("dropTheme") || "Giao diện"}</span>
                                                </div>
                                                <span className="text-xs font-semibold px-2 py-0.5 bg-gray-100 dark:bg-slate-800 border dark:border-slate-700 rounded text-gray-500 dark:text-slate-400 uppercase">
                                                    {theme === "light" ? t("themeDark") || "Tối" : t("themeLight") || "Sáng"}
                                                </span>
                                            </button>

                                            <div className="border-t border-gray-100 dark:border-slate-800 mt-2 pt-1">
                                                <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors text-left font-medium">
                                                    <LogOut size={16} />
                                                    <span>{t("logout") || "Đăng xuất"}</span>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Realtime Notification Toast Popup */}
            {activeToast && (
                <div className="fixed top-20 right-6 z-50 max-w-sm w-full bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 flex items-start gap-3 animate-slide-in transition-all duration-300">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-xl shrink-0 mt-0.5">
                        <Info size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-slate-900 truncate">
                            {activeToast.title}
                        </h4>
                        <p className="text-xs text-slate-500 font-medium mt-1 leading-relaxed line-clamp-3">
                            {activeToast.message}
                        </p>
                        <button 
                            onClick={() => { setActiveToast(null); navigate("/notifications"); }}
                            className="text-[11px] font-bold text-blue-600 hover:text-blue-800 mt-2 block transition-colors"
                        >
                            Xem tất cả thông báo &rarr;
                        </button>
                    </div>
                    <button 
                        onClick={() => setActiveToast(null)}
                        className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all shrink-0"
                    >
                        <X size={15} />
                    </button>
                </div>
            )}
        </header>
    );
}

export default Header;