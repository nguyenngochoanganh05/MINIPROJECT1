import React, { useState, useEffect, useRef } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ
import { UserApi } from "../api/userApi";
import { UserCourseApi } from "../api/userCourseApi";
import Pagination from "../component/common/Pagination";
import AvatarCell from "../component/common/AvatarCell";
import { FiChevronDown, FiChevronUp, FiLock, FiEdit, FiCamera, FiX, FiCheck } from "react-icons/fi";

function Profile() {
    const { user, hasRole } = useAuth();
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống

    // Các trạng thái dữ liệu và loading
    const [loading, setLoading] = useState(true);
    const [profileData, setProfileData] = useState(null);
    const [formData, setFormData] = useState({ username: "", fullname: "", phoneNumber: "", email: "" });
    const [passwordData, setPasswordData] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    
    // Điều khiển trạng thái đóng mở giao diện modal/accordion
    const [isCreatedOpen, setIsCreatedOpen] = useState(true);
    const [isUpdateProfileOpen, setIsUpdateProfileOpen] = useState(false);
    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
    
    // Xử lý File và Preview Avatar
    const [previewAvatar, setPreviewAvatar] = useState("");
    const [avatarFile, setAvatarFile] = useState(null);
    const fileInputRef = useRef(null);

    // Hàm gọi API tải thông tin hồ sơ và danh sách khóa học
    const fetchProfileDetails = async () => {
        if (!user) return;
        try {
            setLoading(true);
            const userRes = await UserApi.getMyProfile();
            const data = userRes.data || userRes;

            setProfileData(data);
            setFormData({ 
                username: data.username || "",
                fullname: data.fullname || "", 
                phoneNumber: data.phoneNumber || "", 
                email: data.email || ""
            });

            const coursesRes = await UserCourseApi.findByUserId(data.id);
            setEnrolledCourses(coursesRes.items || coursesRes.data?.items || []);
        } catch (error) {
            console.error("Lỗi tải thông tin hồ sơ cá nhân:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfileDetails();
    }, [user]);

    if (!user) return <Navigate to="/login" replace />;

    // Handlers cập nhật thông tin cá nhân
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            await UserApi.updateUser(user.id, formData);
            setProfileData(prev => ({ ...prev, ...formData }));
            alert(t("updateSuccess") || "Cập nhật thông tin thành công!");
            setIsUpdateProfileOpen(false);
        } catch (error) {
            alert(t("updateFailed") || "Cập nhật thất bại!");
        }
    };

    // Handlers thay đổi mật khẩu
    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            return alert(t("passwordMismatch") || "Mật khẩu mới không khớp!");
        }
        try {
            await UserApi.changePassword(user.id, { 
                oldPassword: passwordData.oldPassword, 
                newPassword: passwordData.newPassword 
            });
            alert(t("changePasswordSuccess") || "Đổi mật khẩu thành công!");
            setIsChangePasswordOpen(false);
            setPasswordData({ oldPassword: "", newPassword: "", confirmPassword: "" });
        } catch (error) { 
            alert(t("changePasswordFailed") || "Lỗi khi đổi mật khẩu!"); 
        }
    };

    // Chọn file ảnh
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setAvatarFile(file);
        setPreviewAvatar(URL.createObjectURL(file));
    };

    // Upload ảnh đại diện lên máy chủ
    const handleUploadAvatar = async () => {
        if (!avatarFile) {
            alert(t("selectImageError") || "Vui lòng chọn một file ảnh trước!");
            return;
        }
        try {
            setLoading(true);
            await UserApi.changeAvatar(user.id, avatarFile);
            alert(t("uploadAvatarSuccess") || "Thay đổi ảnh đại diện thành công!");
            setIsAvatarModalOpen(false);
            setPreviewAvatar("");
            setAvatarFile(null);
            await fetchProfileDetails(); // 🌟 Đồng bộ tải lại thông tin mới từ backend
        } catch (err) {
            console.error(err);
            alert(t("uploadAvatarFailed") || "Cập nhật ảnh đại diện thất bại!");
        } finally {
            setLoading(false);
        }
    };

    if (loading && !profileData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0f172a] text-slate-500 text-sm font-medium">
                {t("loading") || "Đang tải dữ liệu hồ sơ..."}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] py-10 transition-colors duration-200">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    
                    {/* Cột trái: Thông tin cá nhân người dùng */}
                    <div className="w-full lg:w-1/3 space-y-6">
                        <div className="bg-white dark:bg-[#151f32] p-6 rounded-2xl shadow-xs border border-slate-200 dark:border-slate-800">
                            
                            {/* Avatar Section */}
                            <div className="text-center mb-6">
                                <div 
                                    className="relative w-28 h-28 mx-auto cursor-pointer group rounded-full overflow-hidden border-2 border-slate-200 dark:border-slate-700 shadow-xs"
                                    onClick={() => {
                                        if (profileData?.avatar) setPreviewAvatar(profileData.avatar);
                                        setIsAvatarModalOpen(true);
                                    }}
                                >
                                    <AvatarCell fileName={profileData?.avatar} username={profileData?.username} size="w-28 h-28" />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-200 flex flex-col items-center justify-center text-white text-xs font-semibold gap-1">
                                        <FiCamera size={18} />
                                        <span>{t("changeAvatarBtn") || "Đổi ảnh"}</span>
                                    </div>
                                </div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-4 break-words">
                                    {profileData?.username}
                                </h2>
                                <p className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider mt-1 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md inline-block">
                                    {profileData?.roleName}
                                </p>
                            </div>

                            {/* Detail Fields */}
                            <div className="space-y-3.5 border-t border-slate-100 dark:border-slate-800 pt-5 text-sm">
                                <div className="flex justify-between items-center"><span className="text-slate-400 dark:text-slate-500">{t("userId") || "Mã số ID:"}</span><span className="font-semibold text-slate-700 dark:text-slate-300 select-all">{profileData?.id}</span></div>
                                <div className="flex justify-between items-center"><span className="text-slate-400 dark:text-slate-500">{t("usernameLabel") || "Tên đăng nhập:"}</span><span className="font-semibold text-slate-700 dark:text-slate-300">{profileData?.username}</span></div>
                                <div className="flex justify-between items-center"><span className="text-slate-400 dark:text-slate-500">{t("fullnameLabel") || "Họ và tên:"}</span><span className="font-semibold text-slate-700 dark:text-slate-300">{profileData?.fullname || "---"}</span></div>
                                <div className="flex justify-between items-center"><span className="text-slate-400 dark:text-slate-500">{t("emailLabel") || "Địa chỉ Email:"}</span><span className="font-semibold text-slate-700 dark:text-slate-300 break-all pl-4 text-right">{profileData?.email || "---"}</span></div>
                                <div className="flex justify-between items-center"><span className="text-slate-400 dark:text-slate-500">{t("phoneLabel") || "Số điện thoại:"}</span><span className="font-semibold text-slate-700 dark:text-slate-300">{profileData?.phoneNumber || "---"}</span></div>
                                <div className="flex justify-between items-center"><span className="text-slate-400 dark:text-slate-500">{t("organizationLabel") || "Tổ chức:"}</span><span className="font-semibold text-slate-700 dark:text-slate-300">{profileData?.organizationName || t("none") || "Không"}</span></div>
                            </div>

                            {/* Action Buttons */}
                            <div className="space-y-2 mt-6">
                                <button 
                                    onClick={() => setIsUpdateProfileOpen(true)} 
                                    className="w-full py-2.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 rounded-xl font-semibold text-sm hover:bg-blue-100 dark:hover:bg-blue-950/60 transition cursor-pointer flex items-center justify-center gap-2"
                                >
                                    <FiEdit size={15} /> {t("updateInfoBtn") || "Cập nhật thông tin"}
                                </button>
                                <button 
                                    onClick={() => setIsChangePasswordOpen(true)} 
                                    className="w-full py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-xl font-semibold text-sm hover:bg-slate-200 dark:hover:bg-slate-700/80 transition cursor-pointer flex items-center justify-center gap-2"
                                >
                                    <FiLock size={15} /> {t("changePasswordBtn") || "Đổi mật khẩu"}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Cột phải: Khối quản lý danh sách khóa học liên quan */}
                    <div className="w-full lg:w-2/3">
                        <div className="bg-white dark:bg-[#151f32] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
                            <button 
                                onClick={() => setIsCreatedOpen(!isCreatedOpen)} 
                                className="w-full p-5 font-bold text-left flex justify-between items-center text-slate-900 dark:text-white hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition cursor-pointer border-b border-transparent data-[open=true]:border-slate-100 dark:data-[open=true]:border-slate-800"
                                data-open={isCreatedOpen}
                            >
                                <span className="text-base font-bold">{t("enrolledCoursesTitle") || "Khóa học đã đăng ký"}</span>
                                {isCreatedOpen ? <FiChevronUp className="text-slate-400" size={18} /> : <FiChevronDown className="text-slate-400" size={18} />}
                            </button>
                            
                            {isCreatedOpen && (
                                <div className="p-0 animate-in fade-in duration-200">
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                                {enrolledCourses.length > 0 ? (
                                                    enrolledCourses.map(item => (
                                                        <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-[#0f172a]/30 transition-colors">
                                                            <td className="py-4 px-6">
                                                                <Link 
                                                                    to={`/courses/${item.id}`} 
                                                                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold text-sm break-words"
                                                                >
                                                                    {item.title || t("untitledCourse") || "Khóa học chưa có tên"}
                                                                </Link>
                                                            </td>
                                                            <td className="py-4 px-6 text-right shrink-0">
                                                                <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wide uppercase border
                                                                    ${item.status === 'COMPLETED' 
                                                                        ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 border-green-200/50 dark:border-green-900/30' 
                                                                        : 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30'}`}
                                                                >
                                                                    {item.status === 'COMPLETED' ? (t("statusCompleted") || "Đã xong") : (t("statusLearning") || "Đang học")}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    ))
                                                ) : (
                                                    <tr>
                                                        <td colSpan="2" className="py-12 text-center text-slate-400 dark:text-slate-500 text-sm font-medium">
                                                            {t("noEnrolledCourses") || "Bạn chưa tham gia đăng ký bất kỳ khóa học nào."}
                                                        </td>
                                                    </tr>
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Modal Cập nhật hồ sơ thông tin cá nhân */}
            {isUpdateProfileOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="absolute inset-0" onClick={() => setIsUpdateProfileOpen(false)} />
                    <form onSubmit={handleUpdateProfile} className="bg-white dark:bg-[#151f32] border dark:border-slate-800 p-6 rounded-2xl w-full max-w-md relative shadow-2xl animate-zoom-in">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">{t("updateProfileModalTitle") || "Cập nhật thông tin cá nhân"}</h3>
                        
                        <div className="space-y-3.5 mb-5">
                            <div>
                                <label className="text-xs font-semibold text-slate-400 dark:text-slate-500 block mb-1">{t("usernameField") || "Tên tài khoản (Không thể sửa)"}</label>
                                <input className="w-full border border-slate-200 dark:border-slate-800 p-2.5 text-sm rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-400 dark:text-slate-500 outline-hidden font-medium" value={formData.username} disabled />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">{t("fullnameField") || "Họ và tên"}</label>
                                <input className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-900 p-2.5 text-sm rounded-xl outline-hidden focus:border-blue-500 dark:focus:border-blue-600" value={formData.fullname} onChange={e => setFormData({...formData, fullname: e.target.value})} placeholder={t("fullnamePlaceholder") || "Nhập họ tên"} required />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">{t("phoneField") || "Số điện thoại"}</label>
                                <input className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-900 p-2.5 text-sm rounded-xl outline-hidden focus:border-blue-500 dark:focus:border-blue-600" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} placeholder={t("phonePlaceholder") || "Nhập số điện thoại"} />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block mb-1">{t("emailField") || "Địa chỉ Email"}</label>
                                <input type="email" className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-900 p-2.5 text-sm rounded-xl outline-hidden focus:border-blue-500 dark:focus:border-blue-600" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder={t("emailPlaceholder") || "Nhập thư điện tử"} required />
                            </div>
                        </div>
                        
                        <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <button type="button" onClick={() => setIsUpdateProfileOpen(false)} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer">{t("cancel") || "Hủy"}</button>
                            <button type="submit" className="bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer shadow-xs shadow-blue-500/10">{t("save") || "Lưu lại"}</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Modal Đổi mật khẩu bảo mật */}
            {isChangePasswordOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
                    <div className="absolute inset-0" onClick={() => setIsChangePasswordOpen(false)} />
                    <form onSubmit={handleChangePassword} className="bg-white dark:bg-[#151f32] border dark:border-slate-800 p-6 rounded-2xl w-full max-w-md relative shadow-2xl space-y-4 animate-zoom-in">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{t("changePasswordModalTitle") || "Đổi mật khẩu"}</h3>
                        <div className="space-y-3">
                            <input type="password" placeholder={t("oldPasswordPlaceholder") || "Mật khẩu hiện tại"} className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-900 p-2.5 text-sm rounded-xl outline-hidden focus:border-blue-500" onChange={e => setPasswordData({...passwordData, oldPassword: e.target.value})} required />
                            <input type="password" placeholder={t("newPasswordPlaceholder") || "Mật khẩu mới"} className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-900 p-2.5 text-sm rounded-xl outline-hidden focus:border-blue-500" onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})} required />
                            <input type="password" placeholder={t("confirmPasswordPlaceholder") || "Xác nhận lại mật khẩu mới"} className="w-full border border-slate-200 dark:border-slate-700 dark:bg-slate-900 p-2.5 text-sm rounded-xl outline-hidden focus:border-blue-500" onChange={e => setPasswordData({...passwordData, confirmPassword: e.target.value})} required />
                        </div>
                        <div className="flex justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                            <button type="button" onClick={() => setIsChangePasswordOpen(false)} className="w-full sm:w-auto bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-2.5 px-4 rounded-xl text-sm font-semibold hover:bg-slate-200 transition cursor-pointer">{t("cancel") || "Hủy"}</button>
                            <button type="submit" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-5 rounded-xl text-sm font-semibold transition cursor-pointer shadow-xs shadow-blue-500/10">{t("confirmBtn") || "Xác nhận"}</button>
                        </div>
                    </form>
                </div>
            )}

            {/* Modal Upload & Cập nhật ảnh đại diện */}
            {isAvatarModalOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in">
                    <div className="absolute inset-0" onClick={() => setIsAvatarModalOpen(false)} />
                    <div className="bg-white dark:bg-[#151f32] border dark:border-slate-800 rounded-2xl p-6 w-full max-w-[420px] relative shadow-2xl animate-zoom-in text-center">
                        <button onClick={() => setIsAvatarModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer">
                            <FiX size={18} />
                        </button>
                        <h3 className="text-lg font-bold mb-5 text-slate-900 dark:text-white">
                            {t("avatarModalTitle") || "Ảnh đại diện"}
                        </h3>
                        <div className="flex justify-center mb-6">
                            {previewAvatar ? (
                                <img
                                    src={previewAvatar.startsWith("blob:") ? previewAvatar : `/api/files/preview/${previewAvatar}`}
                                    className="w-48 h-48 rounded-full object-cover border-4 border-slate-100 dark:border-slate-800 shadow-md"
                                    alt="Avatar Preview"
                                    onError={(e) => {
                                        // Dự phòng nếu lỗi link ảnh thật thì hiển thị khối màu xám chữ cái đầu
                                        e.target.style.display = 'none';
                                        document.getElementById('fallback-preview-box').style.display = 'flex';
                                    }}
                                />
                            ) : null}
                            <div 
                                id="fallback-preview-box" 
                                className="w-48 h-48 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center text-slate-400 text-5xl font-bold select-none border border-slate-200 dark:border-slate-700"
                                style={{ display: previewAvatar ? 'none' : 'flex' }}
                            >
                                {profileData?.username?.charAt(0)?.toUpperCase()}
                            </div>
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleAvatarChange}
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => fileInputRef.current.click()}
                                className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-semibold text-sm py-2.5 transition cursor-pointer"
                            >
                                {t("selectImageBtn") || "Chọn ảnh"}
                            </button>
                            <button
                                type="button"
                                onClick={handleUploadAvatar}
                                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-sm py-2.5 transition shadow-xs shadow-blue-500/10 cursor-pointer flex items-center justify-center gap-1.5"
                            >
                                <FiCheck size={16} /> {t("save") || "Lưu lại"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Profile;