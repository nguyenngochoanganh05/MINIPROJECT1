import { useEffect, useState } from "react";
import { FiEdit2, FiImage, FiVideo, FiX } from "react-icons/fi";

function EditCourseModal({
    open,
    course,
    loading = false,
    onClose,
    onSave
}) {

    const [form, setForm] = useState({
        title: "",
        teacherName: "",
        description: "",
        price: ""
    });

    const [thumbnail, setThumbnail] = useState(null);
    const [video, setVideo] = useState(null);

    useEffect(() => {

        if (course) {

            setForm({
                title: course.title || "",
                teacherName: course.teacherName || "",
                description: course.description || "",
                price: course.price || ""
            });

            setThumbnail(null);
            setVideo(null);
        }

    }, [course]);

    if (!open || !course) return null;

    const handleChange = (e) => {

        const { name, value } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const data = new FormData();

        data.append("title", form.title);
        data.append("teacherName", form.teacherName);
        data.append("description", form.description);
        data.append("price", form.price);

        if (thumbnail) {
            data.append("thumbnail", thumbnail);
        }

        if (video) {
            data.append("video", video);
        }

        onSave(course.id, data);

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-5">

            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">

                {/* Header */}

                <div className="flex justify-between items-center border-b px-6 py-5">

                    <div className="flex items-center gap-3">

                        <FiEdit2 className="text-blue-600"/>

                        <h2 className="text-xl font-bold">

                            Chỉnh sửa khóa học

                        </h2>

                    </div>

                    <button
                        onClick={onClose}
                        className="hover:bg-gray-100 p-2 rounded-lg"
                    >
                        <FiX size={22}/>
                    </button>

                </div>

                {/* Body */}

                <form
                    onSubmit={handleSubmit}
                    className="p-6 space-y-5"
                >

                    <div>

                        <label className="font-medium">

                            Tên khóa học

                        </label>

                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            className="mt-2 w-full border rounded-lg p-3"
                        />

                    </div>

                    <div className="grid md:grid-cols-2 gap-5">

                        <div>

                            <label className="font-medium">

                                Giảng viên

                            </label>

                            <input
                                name="teacherName"
                                value={form.teacherName}
                                onChange={handleChange}
                                className="mt-2 w-full border rounded-lg p-3"
                            />

                        </div>

                        <div>

                            <label className="font-medium">

                                Giá

                            </label>

                            <input
                                type="number"
                                name="price"
                                value={form.price}
                                onChange={handleChange}
                                className="mt-2 w-full border rounded-lg p-3"
                            />

                        </div>

                    </div>

                    <div>

                        <label className="font-medium">

                            Mô tả

                        </label>

                        <textarea
                            rows={5}
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            className="mt-2 w-full border rounded-lg p-3"
                        />

                    </div>

                    {/* Thumbnail */}

                    <div>

                        <label className="font-medium flex items-center gap-2">

                            <FiImage/>

                            Ảnh đại diện

                        </label>

                        {
                            course.thumbnailUrl && (

                                <img
                                    src={course.thumbnailUrl}
                                    alt=""
                                    className="mt-3 h-40 rounded-lg border object-cover"
                                />

                            )
                        }

                        <input
                            type="file"
                            accept="image/*"
                            className="mt-3"
                            onChange={(e) =>
                                setThumbnail(e.target.files[0])
                            }
                        />

                    </div>

                    {/* Video */}

                    <div>

                        <label className="font-medium flex items-center gap-2">

                            <FiVideo/>

                            Video giới thiệu

                        </label>

                        {
                            course.video && (

                                <p className="text-gray-500 mt-2">

                                    Video hiện tại:
                                    {" "}
                                    {course.video}

                                </p>

                            )
                        }

                        <input
                            type="file"
                            accept="video/*"
                            className="mt-3"
                            onChange={(e)=>
                                setVideo(e.target.files[0])
                            }
                        />

                    </div>

                    {/* Footer */}

                    <div className="border-t pt-5 flex justify-end gap-3">

                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2 rounded-lg border"
                        >
                            Hủy
                        </button>

                        <button
                            disabled={loading}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                        >

                            {
                                loading
                                    ? "Đang lưu..."
                                    : "Lưu thay đổi"
                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default EditCourseModal;