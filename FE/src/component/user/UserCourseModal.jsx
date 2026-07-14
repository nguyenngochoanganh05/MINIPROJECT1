import { useEffect, useState } from "react";
import { UserCourseApi } from "../../api/userCourseApi";
import EmptyState from "../common/EmptyState"; // Import component EmptyState bạn đang dùng

function UserCourseModal({ open, userId, onClose }) {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open && userId) {
            setLoading(true);
            UserCourseApi.findByUserId(userId)
                .then(res => {
                    // Đảm bảo dữ liệu luôn là mảng (phòng trường hợp API trả về null)
                    setCourses(Array.isArray(res.data) ? res.data : []);
                })
                .catch(() => {
                    setCourses([]); // Nếu lỗi, đặt về mảng rỗng
                    alert("Không tải được danh sách khóa học");
                })
                .finally(() => setLoading(false));
        }
    }, [open, userId]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-900">Danh sách khóa học đã đăng ký</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
                </div>
                
                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    {loading ? (
                        <div className="text-center py-10">Đang tải dữ liệu...</div>
                    ) : courses.length > 0 ? (
                        <div className="space-y-3">
                            {courses.map(item => (
                                <div key={item.id} className="p-4 border border-gray-100 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
                                    <p className="font-semibold text-gray-900">{item.courseName || "Khóa học không xác định"}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        // Sử dụng EmptyState đồng bộ với trang web
                        <EmptyState 
                            title="Không có khóa học" 
                            description="Người dùng này hiện chưa đăng ký khóa học nào." 
                        />
                    )}
                </div>

                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                    <button onClick={onClose} className="px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition">
                        Đóng
                    </button>
                </div>
            </div>
        </div>
    );
}

export default UserCourseModal;