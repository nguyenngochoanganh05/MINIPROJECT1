import { FiAlertTriangle, FiTrash2, FiX } from "react-icons/fi";

function DeleteCourseModal({
    open,
    course,
    loading = false,
    onClose,
    onConfirm
}) {

    if (!open || !course) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-5">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">

                {/* Header */}

                <div className="p-6 border-b flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">

                            <FiAlertTriangle
                                size={24}
                                className="text-red-600"
                            />

                        </div>

                        <div>

                            <h2 className="text-xl font-bold">
                                Xóa khóa học
                            </h2>

                            <p className="text-sm text-gray-500">
                                Hành động này không thể hoàn tác
                            </p>

                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100"
                    >
                        <FiX size={20}/>
                    </button>

                </div>

                {/* Body */}

                <div className="p-6">

                    <p className="text-gray-700">

                        Bạn có chắc chắn muốn xóa khóa học

                    </p>

                    <div className="mt-5 border rounded-xl p-4 bg-gray-50">

                        <div className="font-semibold text-lg">

                            {course.title}

                        </div>

                        <div className="text-sm text-gray-500 mt-1">

                            Giảng viên:
                            {" "}
                            {course.teacherName}

                        </div>

                        <div className="text-sm text-gray-500">

                            ID:
                            {" "}
                            {course.id}

                        </div>

                    </div>

                    <div className="mt-5 text-sm text-red-600">

                        Sau khi xóa, dữ liệu khóa học sẽ mất vĩnh viễn.

                    </div>

                </div>

                {/* Footer */}

                <div className="border-t p-5 flex justify-end gap-3">

                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="px-5 py-2 rounded-lg border hover:bg-gray-100"
                    >
                        Hủy
                    </button>

                    <button
                        disabled={loading}
                        onClick={() => onConfirm(course.id)}
                        className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
                    >

                        <FiTrash2 />

                        {loading ? "Đang xóa..." : "Xóa khóa học"}

                    </button>

                </div>

            </div>

        </div>
    );
}

export default DeleteCourseModal;