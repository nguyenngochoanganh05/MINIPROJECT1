import CourseRow from "./CourseRow";
import Pagination from "../common/Pagination";

function CourseTable({
    courses = [],
    paging = {
        page: 1,
        totalPages: 1,
        totalElements: 0,
    },
    loading = false,
    onView,
    onEdit,
    onDelete,
    onPageChange,
}) {

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-16 text-center">
                <p className="text-gray-500">
                    Đang tải danh sách khóa học...
                </p>
            </div>
        );
    }
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full">
                <thead className="bg-gray-50 border-b">
                    <tr className="text-sm text-gray-600">
                        <th className="px-6 py-4 w-24">
                            Ảnh
                        </th>
                        <th className="px-6 py-4 text-left">
                            Khóa học
                        </th>
                        <th className="px-6 py-4 text-left">
                            Giảng viên
                        </th>
                        <th className="px-6 py-4 text-center">Trạng thái</th>
                        <th className="px-6 py-4 text-center">
                            Giá
                        </th>
                        <th className="px-6 py-4 text-center">
                            Học viên
                        </th>
                        <th className="px-6 py-4 text-center">
                            Đánh giá
                        </th>
                        <th className="px-6 py-4 text-center">
                            Thao tác
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {
                        courses.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={7}
                                    className="text-center py-14 text-gray-500"
                                >
                                    Chưa có khóa học nào.
                                </td>
                            </tr>
                        ) : (
                            courses.map(course => (
                                <CourseRow
                                    key={course.id}
                                    course={course}
                                    onView={onView}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />
                            ))
                        )
                    }
                </tbody>
            </table>
            <div className="border-t bg-gray-50 px-6 py-4 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                    Tổng số khóa học:
                    <span className="font-semibold text-gray-700 ml-2">
                        {paging.totalElements}
                    </span>
                </div>
                <Pagination
                    page={paging.page}
                    totalPages={paging.totalPages}
                    onPageChange={onPageChange}
                />
            </div>
        </div>
    );
}
export default CourseTable;