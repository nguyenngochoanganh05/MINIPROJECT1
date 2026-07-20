import { useState, useEffect } from "react";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import { FileApi } from "../../api/fileApi";
import StatusBadge from "../common/StatusBadge";

function CourseRowApproval({ course, onApprove, onReject }) {
    const [thumbnailUrl, setThumbnailUrl] = useState(null);

    useEffect(() => {
        const fetchThumbnail = async () => {
            if (course.thumbnail) {
                try {
                    const response = await FileApi.getPublicFileUrl(course.thumbnail);
                    const url = response.data?.data || response.data || response;
                    setThumbnailUrl(url);
                } catch (error) {
                    console.error("Lỗi tải ảnh phê duyệt:", error);
                }
            }
        };
        fetchThumbnail();
    }, [course.thumbnail]);

    return (
        <tr className="border-b hover:bg-orange-50/30 transition">
            {/* Thumbnail */}
            <td className="px-6 py-4">
                {thumbnailUrl ? (
                    <img src={thumbnailUrl} alt={course.title} className="w-20 h-12 rounded-lg object-cover border" />
                ) : (
                    <div className="w-20 h-12 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 text-xs">No Image</div>
                )}
            </td>

            {/* Title */}
            <td className="px-6 py-4">
                <div className="font-semibold text-gray-800">{course.title}</div>
                <div className="text-xs text-gray-500 mt-1">ID: {course.id}</div>
            </td>

            {/* Teacher */}
            <td className="px-6 py-4 text-gray-700">{course.teacherName}</td>

            {/* Status */}
            <td className="px-6 py-4 text-center">
                <StatusBadge status={course.courseStatus} />
            </td>

            {/* Price */}
            <td className="px-6 py-4 text-center font-semibold text-green-600">
                {course.price ? `${Number(course.price).toLocaleString("vi-VN")} đ` : "Miễn phí"}
            </td>

            {/* Actions phê duyệt */}
            <td className="px-6 py-4">
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => onApprove(course)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-100 text-green-700 hover:bg-green-600 hover:text-white transition font-medium text-xs shadow-sm"
                        title="Phê duyệt cho phép xuất bản"
                    >
                        <FiCheckCircle size={14} /> Duyệt
                    </button>
                    <button
                        onClick={() => onReject(course)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-600 hover:text-white transition font-medium text-xs shadow-sm"
                        title="Từ chối xuất bản"
                    >
                        <FiXCircle size={14} /> Từ chối
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default CourseRowApproval;