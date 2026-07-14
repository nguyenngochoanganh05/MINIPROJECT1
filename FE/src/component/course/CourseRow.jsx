import {
    FiEye,
    FiEdit2,
    FiTrash2
} from "react-icons/fi";
import StatusBadge from "../common/StatusBadge";
import { FileApi } from "../../api/fileApi";
import { useState, useEffect } from "react";
function CourseRow({course,onView,onEdit,onDelete}) {
    const [thumbnailUrl, setThumbnailUrl] = useState(null); // 3. State lưu URL ảnh

    // 4. Load ảnh khi component mount hoặc khi course.thumbnail thay đổi
    useEffect(() => {
        const fetchThumbnail = async () => {
            if (course.thumbnail) {
                try {
                    const response = await FileApi.getPublicFileUrl(course.thumbnail);
                    // Giả định response trả về là { data: "url_string" } hoặc trực tiếp là url
                    const url = response.data?.data || response.data || response;
                    setThumbnailUrl(url);
                } catch (error) {
                    console.error("Lỗi khi tải ảnh:", error);
                }
            }
        };

        fetchThumbnail();
    }, [course.thumbnail]);
    return (
        <tr className="border-b hover:bg-gray-50 transition">
            {/* Thumbnail */}
            <td className="px-6 py-4">
                {thumbnailUrl ? (
                    <img
                        src={thumbnailUrl}
                        alt={course.title}
                        className="w-20 h-12 rounded-lg object-cover border"
                    />
                ) : (
                    <div className="w-20 h-12 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 text-xs">
                        No Image
                    </div>
                )}
            </td>
            {/* Title */}
            <td className="px-6 py-4">
                <div className="font-semibold text-gray-800">
                    {course.title}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                    ID: {course.id}
                </div>
            </td>
            {/* Teacher */}
            <td className="px-6 py-4">
                <div className="text-gray-700">
                    {course.teacherName}
                </div>
            </td>
            <td className="px-6 py-4 text-center">
                <StatusBadge status={course.courseStatus} /> 
            </td>
            {/* Price */}
            <td className="px-6 py-4 text-center">
                <span className="font-semibold text-green-600">
                    {
                        course.price
                            ? `${Number(course.price).toLocaleString("vi-VN")} đ`
                            : "Miễn phí"
                    }
                </span>
            </td>
            {/* Students */}
            <td className="px-6 py-4 text-center">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                    {course.totalStudents ?? 0}
                </span>
            </td>
            {/* Rating */}
            <td className="px-6 py-4 text-center">
                <span className="text-yellow-500 font-semibold">
                    ⭐ {course.rating ?? "N/A"}
                </span>
            </td>
            {/* Action */}
            <td className="px-6 py-4">
                <div className="flex justify-center gap-3">
                    <button
                        onClick={() => onView(course)}
                        className="w-9 h-9 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                        title="Chi tiết"
                    >
                        <FiEye className="mx-auto" />
                    </button>
                    <button
                        onClick={() => onEdit(course)}
                        className="w-9 h-9 rounded-lg bg-yellow-100 text-yellow-600 hover:bg-yellow-500 hover:text-white transition"
                        title="Chỉnh sửa"
                    >
                        <FiEdit2 className="mx-auto" />
                    </button>
                    <button
                        onClick={() => onDelete(course)}
                        className="w-9 h-9 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
                        title="Xóa"
                    >
                        <FiTrash2 className="mx-auto" />
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default CourseRow;