import { useEffect, useState } from "react";
import { CourseApi } from "../../api/courseApi";
import {FileApi} from "../../api/fileApi";
function CourseManagementList() {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedCourse, setSelectedCourse] = useState(null);
    const [openPopup, setOpenPopup] = useState(false);
    const [page, setPage] = useState(1);
    const [size] = useState(10);

    const [totalPages, setTotalPages] = useState(1);
    const [totalElements, setTotalElements] = useState(0);
    useEffect(() => {
        loadCourses();
    }, []);
    const loadCourses = async () => {
        try {
            setLoading(true);
            const response = await CourseApi.getAll();
            setCourses(response.items);

        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {

        if (!window.confirm("Bạn có chắc muốn xóa khóa học này?")) {
            return;
        }

        try {

            await CourseApi.delete(id);

            setCourses(prev => prev.filter(x => x.id !== id));

        } catch (e) {

            alert("Xóa thất bại");

        }

    };

    const handleViewDetail = async (id) => {
        try {
            const response = await CourseApi.getById(id);
            const courseData = response.data;

            let thumbUrl = null;
            let videoUrl = null;

            // Dùng đúng tên biến nhận từ API: "thumbnail"
            if (courseData.thumbnail) { 
                // Gọi public vì thumbnail khóa học là public
                const thumbRes = await FileApi.getPublicFileUrl(courseData.thumbnail);
                thumbUrl = thumbRes.data; // Nếu response là { "data": "..." } thì sửa thành thumbRes.data.data
            }

            if (courseData.video) {
                const videoRes = await FileApi.getPublicFileUrl(courseData.video);
                videoUrl = videoRes.data;
            }

            setSelectedCourse({
                ...courseData,
                thumbnailUrl: thumbUrl,
                videoUrl: videoUrl
            });
            setOpenPopup(true);
        } catch (e) {
            console.error("Lỗi:", e);
            alert("Không lấy được thông tin khóa học hoặc file");
        }
    };

    if (loading) {
        return (
            <div className="p-10 text-center">
                Đang tải...
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow border overflow-hidden">
            <table className="w-full text-left border-collapse">
                <thead className="bg-gray-50 border-b">
                    <tr>
                        <th className="px-6 py-4 font-semibold text-gray-700">ID</th>
                        <th className="px-6 py-4 font-semibold text-gray-700">Tên khóa học</th>
                        <th className="px-6 py-4 font-semibold text-gray-700 text-center">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {courses.map(course => (
                        <tr key={course.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4 text-gray-600">{course.id}</td>
                            <td 
                                className="px-6 py-4 text-blue-600 cursor-pointer hover:underline font-medium"
                                onClick={() => handleViewDetail(course.id)}
                            >
                                {course.title}
                            </td>
                            <td className="px-6 py-4 text-center">
                                <button
                                    className="text-red-600 hover:text-red-800 font-medium"
                                    onClick={() => handleDelete(course.id)}
                                >
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Footer: Tổng số và Phân trang */}
            <div className="border-t px-6 py-4 flex items-center justify-between bg-gray-50/50">
                <div className="text-sm text-gray-600">
                    Tổng số khóa học: <span className="font-bold">{totalElements}</span>
                </div>
                
                <div className="flex items-center gap-2">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(p => p - 1)}
                        className="px-3 py-1 border rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        ← Trước
                    </button>
                    <span className="text-sm font-medium">Trang {page} / {totalPages}</span>
                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage(p => p + 1)}
                        className="px-3 py-1 border rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Sau →
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CourseManagementList;