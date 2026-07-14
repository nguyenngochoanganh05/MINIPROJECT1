import { useEffect, useState, useCallback } from "react";
import { CourseApi } from "../api/courseApi"; // Đảm bảo đường dẫn này đúng
import { Link } from "react-router-dom";
import { FileApi } from "../api/fileApi"; // Đảm bảo đường dẫn này đúng
function CourseList() {
    const [courses, setCourses] = useState([]);
    const [page, setPage] = useState(1);
    const [size] = useState(10);

    const [totalPages, setTotalPages] = useState(1);
    const [totalElements, setTotalElements] = useState(0);
    const [keyword, setKeyword] = useState("");
    const [searchKeyword, setSearchKeyword] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const fetchCourses = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await CourseApi.getPublish(searchKeyword, page, size);
            const items = response.items || [];

            // Xử lý lấy URL ảnh và video cho từng khóa học
            const coursesWithUrls = await Promise.all(
                items.map(async (course) => {
                    let thumbnailUrl = null;
                    let videoUrl = null;

                    try {
                        if (course.thumbnail) {
                            const res = await FileApi.getPublicFileUrl(course.thumbnail);
                            thumbnailUrl = res.data?.data || res.data;
                        }
                        if (course.video) {
                            const res = await FileApi.getPublicFileUrl(course.video);
                            videoUrl = res.data?.data || res.data;
                        }
                    } catch (err) {
                        console.error("Lỗi lấy URL cho khóa học " + course.id, err);
                    }

                    return { ...course, thumbnailUrl, videoUrl };
                })
            );

            setCourses(coursesWithUrls);
            setTotalPages(response.totalPages);
            setTotalElements(response.totalElements);
        } catch (error) {
            console.error(error);
            setCourses([]);
        } finally {
            setIsLoading(false);
        }
    }, [searchKeyword, page, size]);

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    useEffect(() => {
    // 1. Thiết lập độ trễ: Đợi 500ms sau khi người dùng ngừng gõ mới tìm kiếm
        const delayDebounceFn = setTimeout(() => {
            setPage(1); // Reset về trang 1
            setSearchKeyword(keyword); // Cập nhật từ khóa để trigger fetchCourses
        }, 500);

        // 2. Cleanup function: Nếu người dùng gõ tiếp trong vòng 500ms, 
        // hàm setTimeout cũ sẽ bị xóa và đếm lại từ đầu
        return () => clearTimeout(delayDebounceFn);
    }, [keyword]);

    return (
        <div className="min-h-screen bg-gray-50 font-sans">

            {/* --- MAIN CONTENT --- */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                {/* Tiêu đề & Thanh tìm kiếm */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-gray-900">Khám phá khóa học</h1>
                        <p className="text-gray-500 mt-1">Nâng cao kỹ năng của bạn với các khóa học chất lượng.</p>
                    </div>

                    <div className="flex w-full md:w-96 relative">
                        <input
                            type="text"
                            placeholder="Tìm kiếm khóa học..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="w-full pl-4 pr-12 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm transition-all"
                        />

                    </div>
                </div>

                {/* Khu vực hiển thị dữ liệu */}
                {isLoading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 border-dashed">
                        <p className="text-gray-500 text-lg">Không tìm thấy khóa học nào phù hợp.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div
                                key={course.id}
                                className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col"
                            >
                                {/* Thumbnail giả lập (Bạn có thể thay bằng img nếu API có thuộc tính ảnh) */}
                                <div className="h-48 relative overflow-hidden flex items-center justify-center bg-gray-100">
                                    {course.thumbnailUrl ? (
                                        <img 
                                            src={course.thumbnailUrl} 
                                            alt={course.title} 
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <span className="text-gray-400 font-bold text-4xl opacity-50">NO IMAGE</span>
                                    )}
                                </div>

                                <div className="p-5 flex flex-col flex-grow">
                                    <Link to={`/courses/${course.id}`}>
                                        <h3 className="text-lg font-bold ...">{course.title}</h3>
                                    </Link>
                                    
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                                            {course.teacherName ? course.teacherName.charAt(0) : "T"}
                                        </div>
                                        <p className="text-sm text-gray-600 font-medium">
                                            {course.teacherName}
                                        </p>
                                    </div>

                                    <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-grow">
                                        {course.description}
                                    </p>

                                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                                        <span className="text-lg font-bold text-red-600">
                                            {course.price ? `${course.price.toLocaleString("vi-VN")} đ` : "Miễn phí"}
                                        </span>
                                        
                                        {course.videoUrl && (
                                            <a
                                                href={course.videoUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                                            >
                                                Xem Intro
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                <div className="flex justify-center items-center gap-4 mt-8">

                    <button
                        disabled={page === 1}
                        onClick={() => setPage((p) => p - 1)}
                        className="px-4 py-2 rounded border disabled:opacity-50"
                    >
                        ← Trước
                    </button>

                    <span>
                        Trang {page} / {totalPages}
                    </span>

                    <button
                        disabled={page >= totalPages}
                        onClick={() => setPage((p) => p + 1)}
                        className="px-4 py-2 rounded border disabled:opacity-50"
                    >
                        Sau →
                    </button>

                </div>
            </main>
        </div>
    );
}

export default CourseList;