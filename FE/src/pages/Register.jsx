import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthApi } from "../api/authApi"; // Thay bằng đường dẫn file API thực tế của bạn
import { OrganizationApi } from "../api/organizationApi";
function Register() {
    const [fullname, setFullname] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [organizationName, setOrganizationName] = useState(""); // Đã đổi tên state    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [organizations, setOrganizations] = useState([]); // Thêm state này
    const [selectedOrgId, setSelectedOrgId] = useState(""); // Lưu ID tổ chức
    const navigate = useNavigate();

    useEffect(() => {
        const fetchOrgs = async () => {
            try {
                // Giả sử API trả về mảng hoặc có thuộc tính .items
                const res = await OrganizationApi.findAll("",1,10); 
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
            setError("Vui lòng điền đầy đủ các thông tin bắt buộc.");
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
                // Nếu selectedOrgId là chuỗi rỗng "", nó sẽ trả về null
                organizationId: selectedOrgId !== "" ? parseInt(selectedOrgId) : null
            };
            
            await AuthApi.register(data);
            alert("Đăng ký thành công!"); 
            navigate("/login");
        } catch (err) {
            console.error("Lỗi đăng ký:", err);
            setError(err.response?.data?.message || "Quá trình đăng ký thất bại.");
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 font-sans py-12">
            <div className="bg-white p-8 rounded-xl shadow-md w-96 border border-gray-100">
                <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">Đăng ký</h2>
                
                {/* Hiển thị thông báo lỗi nếu có */}
                {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm border border-red-200 rounded-lg">
                        {error}
                    </div>
                )}

                <form className="space-y-4" onSubmit={handleRegister}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Họ và tên</label>
                        <input 
                            type="text" 
                            placeholder="Nguyễn Văn A"
                            value={fullname}
                            onChange={(e) => setFullname(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tên đăng nhập</label>
                        <input 
                            type="text" 
                            placeholder="Tên dùng để đăng nhập"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input 
                            type="email" 
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                        <input 
                            type="text" 
                            placeholder="Nhập số điện thoại"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" 
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Tổ chức</label>
                        <select 
                            value={selectedOrgId}
                            onChange={(e) => setSelectedOrgId(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                        >
                            <option value="">Không thuộc tổ chức nào</option>
                            {/* <option value="">Chọn tổ chức của bạn</option> */}
                            {organizations.map((org) => (
                                <option key={org.id} value={org.id}>
                                    {org.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mật khẩu</label>
                        <input 
                            type="password" 
                            placeholder="Tạo mật khẩu"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all" 
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className={`w-full text-white font-medium py-2 rounded-lg transition-colors shadow-sm mt-2 ${isLoading ? 'bg-green-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                    >
                        {isLoading ? "Đang xử lý..." : "Đăng ký tài khoản"}
                    </button>
                </form>

                {/* Dải phân cách */}
                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-200"></div>
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">Hoặc</span>
                    </div>
                </div>

                {/* Nút đăng ký Google */}
                <button type="button" className="w-full flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 font-medium py-2 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Đăng ký bằng Google
                </button>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Đã có tài khoản? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Đăng nhập</Link>
                </p>
                
                <div className="mt-4 text-center">
                    <Link to="/" className="text-sm text-gray-500 hover:text-gray-800 transition-colors">← Về trang chủ</Link>
                </div>
            </div>
        </div>
    );
}

export default Register;