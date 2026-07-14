import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
    OrganizationApi,
    OrganizationCourseApi,
} from "../api/organizationApi";
import { FileApi } from "../api/fileApi";
import Pagination from "../component/common/Pagination";

function OrganizationCourseDashboard() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [organization, setOrganization] = useState(null);

    const [courses, setCourses] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [searchKeyword, setSearchKeyword] = useState("");

    const [page, setPage] = useState(1);

    const [paging, setPaging] = useState({
        page: 1,
        size: 10,
        totalPages: 1,
        totalElements: 0,
    });

    const loadCourses = async () => {

        try {

            setLoading(true);

            // Thông tin organization
            const orgRes = await OrganizationApi.findById(id);

            setOrganization(orgRes.data);

            // Danh sách course
            const response =
                await OrganizationCourseApi.getOrgCourse(
                    id,
                    searchKeyword,
                    page,
                    10
                );

            const items = response.items || [];

            const coursesWithThumbnail = await Promise.all(

                items.map(async (course) => {

                    let thumbnailUrl = null;

                    try {

                        if (course.thumbnail) {

                            const res =
                                await FileApi.getPublicFileUrl(
                                    course.thumbnail,
                                    "my-bucket1"
                                );

                            thumbnailUrl =
                                res.data?.data || res.data;

                        }

                    } catch (err) {

                        console.error(err);

                    }

                    return {

                        ...course,

                        thumbnailUrl,

                    };

                })
            );
            setCourses(coursesWithThumbnail);
            setPaging({
                page: response.page,
                size: response.size,
                totalPages: response.totalPages,
                totalElements: response.totalElements,
            });
        } catch (err) {
            console.error(err);
            alert("Không thể tải danh sách khóa học.");
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        loadCourses();
    }, [page, searchKeyword]);
    const handleSearch = () => {
        setPage(1);
        setSearchKeyword(search);
    };
    const handleDelete = async (courseId) => {
        if (!window.confirm("Xóa khóa học khỏi tổ chức?"))
            return;
        try {
            await OrganizationCourseApi.deleteCourse(courseId);
            loadCourses();
        } catch (err) {
            console.error(err);
            alert("Không thể xóa.");
        }
    };
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="max-w-7xl mx-auto py-8 px-6">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Khóa học của tổ chức
                        </h1>
                        <p className="text-gray-500 text-sm mt-1">
                            {organization?.name}
                        </p>
                    </div>
                    <button
                        onClick={() => navigate(-1)}
                        className="bg-gray-200 px-4 py-2 rounded-lg"
                    >
                        Quay lại
                    </button>
                </div>
                <div className="bg-white rounded-xl shadow p-5 mb-6">
                    <div className="flex gap-3">
                        <input
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            onKeyDown={(e) => {
                                if (e.key === "Enter")
                                    handleSearch();
                            }}
                            placeholder="Tìm kiếm khóa học"
                            className="flex-1 border rounded-lg px-4 py-3"
                        />
                        <button
                            onClick={handleSearch}
                            className="bg-blue-600 text-white px-6 rounded-lg"
                        >
                            Tìm kiếm
                        </button>
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">Ảnh</th>
                                <th className="p-4">Tên khóa học</th>
                                <th className="p-4">Giảng viên</th>
                                <th className="p-4">Giá</th>
                                <th className="p-4">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                loading ?
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center p-10"
                                    >
                                        Đang tải...
                                    </td>
                                </tr>
                                :
                                courses.length===0 ?
                                <tr>
                                    <td
                                        colSpan="5"
                                        className="text-center p-10"
                                    >
                                        Không có khóa học.
                                    </td>
                                </tr>
                                :
                                courses.map(course=>(
                                    <tr
                                        key={course.id}
                                        className="border-t hover:bg-gray-50"
                                    >
                                        <td className="p-4">
                                            <img
                                                src={
                                                    course.thumbnailUrl ||
                                                   "https://placehold.co/80x60"
                                                }
                                                className="w-20 h-14 rounded object-cover"
                                                alt=""
                                            />
                                        </td>
                                        <td className="p-4">
                                            <Link
                                                to={`/courses/${course.id}`}
                                                className="text-blue-600 hover:underline"
                                            >
                                                {course.title}
                                            </Link>
                                        </td>
                                        <td className="p-4">
                                            {course.teacherName}
                                        </td>
                                        <td className="p-4">
                                            {
                                                course.price ?
                                                course.price.toLocaleString("vi-VN")+" đ"
                                                :
                                                "Miễn phí"
                                            }
                                        </td>
                                        <td className="p-4">
                                            <button
                                                onClick={()=>
                                                    handleDelete(course.id)
                                                }
                                                className="text-red-600 hover:underline"
                                            >
                                                Xóa khỏi tổ chức
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            }
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-between items-center mt-6">
                    <div>
                        Tổng:
                        <strong>
                            {" "}
                            {paging.totalElements}
                        </strong>
                    </div>
                    <Pagination
                        page={paging.page}
                        totalPages={paging.totalPages}
                        onPageChange={setPage}
                    />
                </div>
            </div>
        </div>
    );
}
export default OrganizationCourseDashboard;