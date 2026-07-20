import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthApi } from "../api/authApi"; 
import { OrganizationApi } from "../api/organizationApi";
import { useLanguage } from "../context/LanguageContext"; // 🌟 Tích hợp Hệ thống Đa ngôn ngữ

function Register() {
    const [fullname, setFullname] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); // Đã loại bỏ khai báo lặp biến thừa
    const [isLoading, setIsLoading] = useState(false);
    const [organizations, setOrganizations] = useState([]); 
    const [selectedOrgId, setSelectedOrgId] = useState(""); 
    
    const navigate = useNavigate();
    const { t } = useLanguage(); // Khởi tạo hook dịch thuật hệ thống

    useEffect(() => {
        const fetchOrgs = async () => {
            try {
                const res = await OrganizationApi.findAll("", 1, 10); 
                setOrganizations(res.items || res || []);
            } catch (err) {
                console.error("Không thể tải danh sách tổ chức", err);
            }
        };
        fetchOrgs();
    }, []);

    const handleRegister = async (e) => {
        e.preventDefault();
        
        if (!fullname || !username || !email || !phoneNumber || !password) {
            setError(t("registerFieldsRequired") || "Vui lòng điền đầy đủ các thông tin bắt buộc.");
            return;
        }

        setIsLoading(true);
        setError("");

        try {
            const data = { 
                fullname, 
                username, 
                email, 
                phoneNumber,
                password,
                organizationId: selectedOrgId !== "" ? parseInt(selectedOrgId) : null
            };
            
            await AuthApi.register(data);
            alert(t("registerSuccess") || "Đăng ký thành công!"); 
            navigate("/login");
        } catch (err) {
            console.error("Lỗi đăng ký:", err);
            setError(err.response?.data?.message || t("registerFailedError") || "Quá trình đăng ký thất bại.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0f172a] font-sans py-12 px-4 transition-colors duration-200">
            <div className="bg-white dark:bg-[#151f32] p-8 rounded-xl shadow-xs w-full max-w-sm border border-slate-200/80 dark:border-slate-800 animate-fade-in">
                <h2 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-6">
                    {t("registerTitle") || "Đăng ký"}
                </h2>
                
                {/* Khối hiển thị thông báo lỗi */}
                {error && (
                    <div className="mb-4 p-3 bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 text-xs border border-rose-200/60 dark:border-rose-900/30 rounded-lg font-medium">
                        {error}
                    </div>
                )}

                <form className="space-y-4" onSubmit={handleRegister}>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                            {t("fullnameLabelShort") || "Họ và tên"}
                        </label>
                        <input 
                            type="text" 
                            placeholder={t("fullnamePlaceholder") || "Nguyễn Văn A"}
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            className="w-full px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 transition-all font-medium" 
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                            {t("usernameLabelShort") || "Tên đăng nhập"}
                        </label>
                        <input 
                            type="text" 
                            placeholder={t("usernameRegisterPlaceholder") || "Tên dùng để đăng nhập"}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 transition-all font-medium" 
                            spellCheck="false"
                            autoComplete="username"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                            {t("emailLabelShort") || "Email"}
                        </label>
                        <input 
                            type="email" 
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 transition-all font-medium" 
                            autoComplete="email"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                            {t("phoneLabelShort") || "Số điện thoại"}
                        </label>
                        <input 
                            type="text" 
                            placeholder={t("phonePlaceholder") || "Nhập số điện thoại"}
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="w-full px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 transition-all font-medium" 
                            autoComplete="tel"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                            {t("organizationLabelShort") || "Tổ chức"}
                        </label>
                        <select 
                            value={selectedOrgId}
                            onChange={(e) => setSelectedOrgId(e.target.value)}
                            className="w-full px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 transition-all font-medium cursor-pointer"
                        >
                            <option value="">{t("noOrganizationOption") || "Không thuộc tổ chức nào"}</option>
                            {organizations.map((org) => (
                                <option key={org.id} value={org.id}>
                                    {org.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                            {t("passwordLabel") || "Mật khẩu"}
                        </label>
                        <input 
                            type="password" 
                            placeholder={t("passwordRegisterPlaceholder") || "Tạo mật khẩu"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 text-sm border border-slate-200 dark:border-slate-700 dark:bg-slate-900 text-slate-900 dark:text-white rounded-lg focus:outline-hidden focus:ring-2 focus:ring-green-500 dark:focus:ring-green-600 transition-all" 
                            autoComplete="new-password"
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className={`w-full text-white text-sm font-semibold py-2.5 rounded-lg transition shadow-xs mt-2 cursor-pointer ${
                            isLoading 
                                ? 'bg-green-400 dark:bg-green-500/50 cursor-not-allowed' 
                                : 'bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500 shadow-green-500/10'
                        }`}
                    >
                        {isLoading ? (t("processing") || "Đang xử lý...") : (t("registerSubmitBtn") || "Đăng ký tài khoản")}
                    </button>
                </form>

                {/* Đường phân cách */}
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200 dark:border-slate-800"></div>
                    </div>
                    <div className="relative flex justify-center text-xs font-medium">
                        <span className="px-3 bg-white dark:bg-[#151f32] text-slate-400 dark:text-slate-500">
                            {t("separatorOr") || "Hoặc"}
                        </span>
                    </div>
                </div>

                {/* Đăng ký ứng dụng bên thứ ba - Google */}
                <button 
                    type="button" 
                    className="w-full flex items-center justify-center gap-2 bg-white dark:bg-[#151f32] border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition shadow-xs cursor-pointer"
                >
                    <svg className="size-4 shrink-0" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    {t("registerWithGoogleBtn") || "Đăng ký bằng Google"}
                </button>

                <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {t("alreadyHaveAccountText") || "Đã có tài khoản?"}{" "}
                    <Link to="/login" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
                        {t("loginNowLink") || "Đăng nhập"}
                    </Link>
                </p>
                
                <div className="mt-4 text-center">
                    <Link to="/" className="text-xs font-semibold text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                        {t("backToHomeLink") || "← Về trang chủ"}
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Register;