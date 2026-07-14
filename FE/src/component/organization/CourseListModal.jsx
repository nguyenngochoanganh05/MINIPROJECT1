import { useEffect, useState } from "react";
import { OrganizationCourseApi } from "../../api/organizationApi";
import Pagination from "../common/Pagination";

function CourseListModal({ orgId, onClose }) {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [paging, setPaging] = useState({ page: 1, totalPages: 1 });

    const fetchCourses = async (pageNumber) => {
        try {
            setLoading(true);
            // Gọi API với phân trang (giả sử size là 5)
            const res = await OrganizationCourseApi.getOrgCourse(orgId, "", pageNumber, 5);
            setCourses(res.items || []);
            setPaging({
                page: res.page,
                totalPages: res.totalPages
            });
        } catch (err) {
            console.error(err);
            alert("Không thể tải danh sách khóa học.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCourses(page);
    }, [orgId, page]);

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
                    <h2 className="text-xl font-bold text-gray-800">Danh sách khóa học</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-red-500 text-2xl transition">✕</button>
                </div>
                
                {/* Body */}
                <div className="p-6">
                    {loading ? (
                        <div className="text-center py-10">Đang tải...</div>
                    ) : courses.length > 0 ? (
                        <>
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                                    <tr>
                                        <th className="p-4">ID</th>
                                        <th className="p-4">Tiêu đề</th>
                                        <th className="p-4">Giáo viên</th>
                                        <th className="p-4">Giá</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {courses.map(c => (
                                        <tr key={c.id} className="hover:bg-gray-50 text-sm transition">
                                            <td className="p-4 font-mono text-gray-500">{c.id}</td>
                                            <td className="p-4 font-semibold text-gray-900">
                                                <div className="flex items-center gap-3">
                                                    {/* Bạn có thể thêm OrgLogoCell ở đây nếu muốn hiển thị thumbnail */}
                                                    {c.title}
                                                </div>
                                            </td>
                                            <td className="p-4 text-gray-600">{c.teacherName}</td>
                                            <td className="p-4 text-gray-600 font-medium">
                                                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(c.price)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            
                            {/* Phân trang */}
                            <div className="mt-4">
                                <Pagination 
                                    currentPage={paging.page} 
                                    totalPages={paging.totalPages} 
                                    onPageChange={(p) => setPage(p)} 
                                />
                            </div>
                        </>
                    ) : (
                        <div className="text-center py-10 text-gray-400">Không có khóa học nào.</div>
                    )}
                </div>
            </div>
        </div>
    );
}
export default CourseListModal;