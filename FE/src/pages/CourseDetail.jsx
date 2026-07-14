import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CourseApi } from "../api/courseApi";
import { UserCourseApi } from "../api/userCourseApi";
import { FileApi } from "../api/fileApi";
import { useAuth } from "../context/AuthContext";

function CourseDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                // Lấy thông tin khóa học
                const response = await CourseApi.getById(id);
                const data = response.data;

                let thumbnailUrl = null;
                let videoUrl = null;
                try {
                    if (data.thumbnail) {
                        const res = await FileApi.getPublicFileUrl(
                            data.thumbnail
                        );
                        thumbnailUrl = res.data?.data || res.data;
                    }

                    if (data.video) {
                        const res = await FileApi.getPublicFileUrl(
                            data.video
                        );
                        videoUrl = res.data?.data || res.data;
                    }
                } catch (err) {
                    console.error("Lỗi lấy URL file:", err);
                }

                setCourse({
                    ...data,
                    thumbnailUrl,
                    videoUrl,
                });
            } catch (err) {
                console.error("Lỗi lấy chi tiết khóa học:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchCourse();
    }, [id]);

    const handleRegister = async () => {
        if (!user) {
            alert("Bạn cần đăng nhập để đăng ký!");
            navigate("/login");
            return;
        }

        try {
            await UserCourseApi.create({
                userId: user.id,
                courseId: Number(id),
            });

            alert("Đăng ký thành công!");
            navigate("/");
        } catch (err) {
            console.error(err);
            alert(
                err.response?.data?.message ||
                    "Đăng ký thất bại!"
            );
        }
    };

    if (loading) {
        return <div className="p-20 text-center">Đang tải...</div>;
    }

    if (!course) {
        return <div className="p-20 text-center">Không tìm thấy khóa học.</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50">

            <main className="max-w-6xl mx-auto p-6">
                <div className="bg-white rounded-xl shadow p-6 grid md:grid-cols-2 gap-8">

                    <div>
                        {course.thumbnailUrl ? (
                            <img
                                src={course.thumbnailUrl}
                                alt={course.title}
                                className="w-full rounded-lg"
                            />
                        ) : (
                            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
                                Không có ảnh
                            </div>
                        )}
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold">
                            {course.title}
                        </h1>

                        <p className="mt-3 text-gray-600">
                            Giảng viên: {course.teacherName}
                        </p>

                        <p className="mt-5 text-3xl font-bold text-red-600">
                            {course.price
                                ? `${course.price.toLocaleString("vi-VN")} đ`
                                : "Miễn phí"}
                        </p>

                        <button
                            onClick={handleRegister}
                            className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
                        >
                            Đăng ký khóa học
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow p-6 mt-6">
                    <h2 className="text-2xl font-bold mb-3">
                        Mô tả khóa học
                    </h2>

                    <p className="whitespace-pre-line">
                        {course.description}
                    </p>

                    {course.videoUrl && (
                        <>
                            <h2 className="text-2xl font-bold mt-8 mb-3">
                                Video giới thiệu
                            </h2>

                            <video
                                controls
                                className="w-full rounded-lg"
                            >
                                <source
                                    src={course.videoUrl}
                                    type="video/mp4"
                                />
                                Trình duyệt không hỗ trợ video.
                            </video>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}

export default CourseDetail;