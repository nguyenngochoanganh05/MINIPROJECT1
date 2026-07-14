import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../api/userApi"; // Import hàm mới

function CreateUser() {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        fullname: "",
        phoneNumber: "",
        roleName: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            // Chuyển đổi dữ liệu sang kiểu số nếu cần (backend thường nhận số cho price)
            const payload = {
                ...formData,
                price: Number(formData.price)
            };

            await createUser(payload);
            
            alert("Người dùng đã được tạo thành công!");
            navigate("/user-dashboard?tab=list"); // Chuyển về danh sách sau khi tạo
        } catch (err) {
            console.error("Lỗi tạo người dùng:", err);
            setError(err.response?.data?.message || "Có lỗi xảy ra khi tạo người dùng.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Tạo người dùng mới</h1>
            
            {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg">{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Tên người dùng</label>
                    <input 
                        required
                        type="text"
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        onChange={(e) => setFormData({...formData, username: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input 
                        required
                        type="text"
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Tên đầy đủ</label>
                    <textarea 
                        required
                        rows="4"
                        className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        onChange={(e) => setFormData({...formData, fullname: e.target.value})}
                    ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                        <input 
                            type="number"
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Mật khẩu</label>
                        <input 
                            type="password"
                            className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                    </div>
                </div>

                <button 
                    disabled={isLoading}
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:bg-blue-400"
                >
                    {isLoading ? "Đang xử lý..." : "Tạo người dùng"}
                </button>
            </form>
        </div>
    );
}

export default CreateUser;