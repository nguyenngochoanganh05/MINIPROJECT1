import { useAuth } from "../context/AuthContext";
import { Link, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { UserApi } from "../api/userApi";
import { UserCourseApi } from "../api/userCourseApi"; // Import đúng tên
import Pagination from "../component/common/Pagination";
import { useRef } from "react";
import { FileApi } from "../api/fileApi";
import AvatarCell from "../component/common/AvatarCell";
function Profile() {
    const { user, hasRole } = useAuth();

    // 1. Hooks đặt ở đầu
    const [loading, setLoading] = useState(true);
    const [profileData, setProfileData] = useState(null);
    const [formData, setFormData] = useState({ username: "", fullname: "", phoneNumber: "", email: "", avatar: "" });
    const [passwordData, setPasswordData] = useState({ oldPassword: "", newPassword: "", confirmPassword: "" });
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0
    });
    const [isCreatedOpen, setIsCreatedOpen] = useState(false);
    const [isUpdateProfileOpen, setIsUpdateProfileOpen] = useState(false);
    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);

    const canManageCourses = hasRole(["INSTRUCTOR", "ADMIN", "SUPER_ADMIN"]);

    const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
    const [previewAvatar, setPreviewAvatar] = useState("");
    const [avatarFile, setAvatarFile] = useState(null);
    const fileInputRef = useRef(null);
    // 2. Fetch dữ liệu
    useEffect(() => {
        const fetchData = async () => {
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
                setEnrolledCourses(coursesRes.items || []);
            } catch (error) {
                console.error("Lỗi fetch:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    // 3. Handlers
    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            await UserApi.updateUser(user.id, formData);
            setProfileData({ ...profileData, ...formData });
            alert("Cập nhật thành công!");
            setIsUpdateProfileOpen(false);
        } catch (error) {
            alert("Cập nhật thất bại!");
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) return alert("Mật khẩu mới không khớp!");
        try {
            await UserApi.changePassword(user.id, { oldPassword: passwordData.oldPassword, newPassword: passwordData.newPassword });
            alert("Đổi mật khẩu thành công!");
            setIsChangePasswordOpen(false);
        } catch (e) { alert("Lỗi đổi mật khẩu!"); }
    };
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setAvatarFile(file);
        setPreviewAvatar(URL.createObjectURL(file));
    };
    // Profile.jsx
    const handleUploadAvatar = async () => {
        if (!avatarFile) {
            alert("Vui lòng chọn một file ảnh!");
            return;
        }
        try {
            setLoading(true);

            // Truyền trực tiếp file (đối tượng File từ input) vào hàm
            await UserApi.changeAvatar(user.id, avatarFile);
            
            // Sau khi upload thành công, hãy load lại profile hoặc cập nhật state
            // (Tùy thuộc vào việc server trả về đường dẫn mới hay bạn cần gọi lại API getMyProfile)
            alert("Đổi ảnh thành công!");
            setIsAvatarModalOpen(false);
            // Có thể gọi lại hàm fetch profile ở đây nếu cần
        } catch (err) {
            console.error(err);
            alert("Upload thất bại!");
        } finally {
            setLoading(false);
        }
    };
    if (!user) return <Navigate to="/login" />;
    if (loading) return <div className="p-10 text-center">Đang tải...</div>;

    return (
        <div className="min-h-screen bg-gray-50 font-sans py-10">
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    
                    {/* Cột trái: Thông tin cá nhân */}
                    <div className="lg:w-1/3 space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                            {/* Phần hiển thị Profile (giữ nguyên) */}
                            <div className="text-center mb-6">
                                <div className="relative w-28 h-28 mx-auto cursor-pointer group" onClick={() => setIsAvatarModalOpen(true)}>
                                    {/* Sử dụng AvatarCell với kích thước w-28 h-28 */}
                                    <AvatarCell fileName={profileData.avatar} username={profileData.username} size="w-28 h-28" />
                                    <div className="absolute inset-0 rounded-full bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white font-semibold">
                                        Đổi ảnh
                                    </div>
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mt-4">{profileData.username}</h2>
                            </div>
                            <div className="space-y-4 border-t pt-6 text-sm">
                                <div className="flex justify-between"><span className="text-gray-500">ID:</span><span className="font-semibold">{profileData.id}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Tên đăng nhập:</span><span className="font-semibold">{profileData.username}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Tên đầy đủ:</span><span className="font-semibold">{profileData.fullname}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Email:</span><span className="font-semibold">{profileData.email}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">SĐT:</span><span className="font-semibold">{profileData.phoneNumber}</span></div>
                                <div className="flex justify-between"><span className="text-gray-500">Vai trò:</span><span className="font-semibold">{profileData.roleName}</span></div>
                            </div>
                            <button onClick={() => setIsUpdateProfileOpen(true)} className="w-full mt-6 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition">Cập nhật thông tin</button>
                            <button onClick={() => setIsChangePasswordOpen(true)} className="w-full mt-6 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition">Đổi mật khẩu</button>
                        </div>
                    </div>

                    {/* Cột phải: Danh sách khóa học */}
                    <div className="lg:w-2/3 mt-6">
                        <div className="bg-white rounded-2xl border overflow-hidden">
                            <button 
                                onClick={() => setIsCreatedOpen(!isCreatedOpen)} 
                                className="w-full p-6 font-bold text-left flex justify-between items-center"
                            >
                                Khóa học đã đăng ký <span>{isCreatedOpen ? "▲" : "▼"}</span>
                            </button>
                            
                            {isCreatedOpen && (
                                <div className="p-0 border-t">
                                    <table className="w-full">
                                        <tbody className="divide-y divide-gray-100">
                                            {enrolledCourses.length > 0 ? (
                                                enrolledCourses.map(item => (
                                                    <tr key={item.id} className="hover:bg-gray-50">
                                                        <td className="py-4 px-6">
                                                            <Link 
                                                                to={`/courses/${item.id}`} 
                                                                className="text-blue-600 hover:underline font-medium"
                                                            >
                                                                {item.title || "Khóa học chưa có tên"}
                                                            </Link>
                                                        </td>
                                                        <td className="py-4 px-6 text-right">
                                                            <span className={`px-3 py-1 rounded-full text-xs font-medium 
                                                                ${item.status === 'COMPLETED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                                {item.status || "Đang học"}
                                                            </span>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="2" className="py-6 text-center text-gray-500">
                                                        Bạn chưa đăng ký khóa học nào.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                    
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {/* Modal Cập nhật */}
            {isUpdateProfileOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <form onSubmit={handleUpdateProfile} className="bg-white p-6 rounded-2xl w-full max-w-sm">
                        <h3 className="font-bold mb-4">Cập nhật thông tin</h3>
                        <input className="w-full border p-2 mb-2 rounded bg-gray-100" value={formData.username} disabled />
                        <input className="w-full border p-2 mb-2 rounded" value={formData.fullname} onChange={e => setFormData({...formData, fullname: e.target.value})} placeholder="Họ tên" />
                        <input className="w-full border p-2 mb-2 rounded" value={formData.phoneNumber} onChange={e => setFormData({...formData, phoneNumber: e.target.value})} placeholder="SĐT" />
                        <input className="w-full border p-2 mb-4 rounded" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="Email" />
                        <div className="flex gap-2">
                            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Lưu</button>
                            <button type="button" onClick={() => setIsUpdateProfileOpen(false)} className="bg-gray-200 px-4 py-2 rounded">Hủy</button>
                        </div>
                    </form>
                </div>
            )}
            {isChangePasswordOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <form onSubmit={handleChangePassword} className="bg-white p-6 rounded-2xl w-full max-w-sm space-y-4">
                        <h3 className="font-bold">Đổi mật khẩu</h3>
                        <input type="password" placeholder="Mật khẩu cũ" className="w-full border p-2 rounded" onChange={e => setPasswordData({...passwordData, oldPassword: e.target.value})} />
                        <input type="password" placeholder="Mật khẩu mới" className="w-full border p-2 rounded" onChange={e => setPasswordData({...passwordData, newPassword: e.target.value})} />
                        <input type="password" placeholder="Nhập lại mật khẩu" className="w-full border p-2 rounded" onChange={e => setPasswordData({...passwordData, confirmPassword: e.target.value})} />
                        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Xác nhận</button>
                        <button type="button" onClick={() => setIsChangePasswordOpen(false)} className="w-full bg-gray-200 py-2 rounded">Hủy</button>
                    </form>
                </div>
            )}
            {isAvatarModalOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-[420px]">
                        <h3 className="text-xl font-bold mb-5 text-center">
                            Ảnh đại diện
                        </h3>
                        <div className="flex justify-center">
                            { previewAvatar ?
                                <img
                                    src={previewAvatar}
                                    className="w-60 h-60 rounded-full object-cover border"
                                />
                                :
                                <div className="w-60 h-60 rounded-full bg-gray-100"/>
                            }
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleAvatarChange}
                        />
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => fileInputRef.current.click()}
                                className="
                                    flex-1
                                    bg-blue-600
                                    text-white
                                    rounded-lg
                                    py-2
                                "
                            >
                                Chọn ảnh
                            </button>
                            <button
                                onClick={handleUploadAvatar}
                                className="
                                    flex-1
                                    bg-green-600
                                    text-white
                                    rounded-lg
                                    py-2
                                "
                            >
                                Lưu
                            </button>
                        </div>
                        <button
                            onClick={()=>setIsAvatarModalOpen(false)}
                            className="
                                mt-3
                                w-full
                                py-2
                                rounded-lg
                                bg-gray-200
                            "
                        >
                            Đóng
                        </button>
                    </div>
                </div>
                )}
        </div>
    );
}

export default Profile;
