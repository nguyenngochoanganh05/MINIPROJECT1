import { useState } from "react";
import { OrganizationApi } from "../../api/organizationApi";

function DeleteOrganizationDialog({
    open,
    organization,
    onClose,
    onSuccess,
}) {

    const [loading, setLoading] = useState(false);

    if (!open || !organization) return null;

    const handleDelete = async () => {

        try {

            setLoading(true);

            await OrganizationApi.delete(organization.id);

            alert("Xóa tổ chức thành công.");

            onSuccess();

            onClose();

        } catch (error) {

            console.error(error);

            alert(
                error.response?.data?.message ||
                "Không thể xóa tổ chức."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">

                <div className="p-6">

                    <div className="flex justify-center">

                        <div
                            className="
                                w-20
                                h-20
                                rounded-full
                                bg-red-100
                                flex
                                items-center
                                justify-center
                                text-5xl
                            "
                        >
                            ⚠️
                        </div>

                    </div>

                    <h2
                        className="
                            text-2xl
                            font-bold
                            text-center
                            mt-5
                        "
                    >
                        Xóa tổ chức
                    </h2>

                    <p
                        className="
                            text-center
                            text-gray-600
                            mt-4
                        "
                    >
                        Bạn có chắc chắn muốn xóa tổ chức
                    </p>

                    <p
                        className="
                            text-center
                            text-red-600
                            font-bold
                            text-lg
                            mt-2
                        "
                    >
                        {organization.name}
                    </p>

                    <div
                        className="
                            bg-red-50
                            border
                            border-red-200
                            rounded-lg
                            p-4
                            mt-6
                        "
                    >
                        <p className="text-red-700 text-sm">

                            Hành động này không thể hoàn tác.

                        </p>

                    </div>

                    <div
                        className="
                            flex
                            justify-end
                            gap-3
                            mt-8
                        "
                    >

                        <button
                            onClick={onClose}
                            disabled={loading}
                            className="
                                px-5
                                py-2
                                rounded-lg
                                bg-gray-200
                                hover:bg-gray-300
                            "
                        >
                            Hủy
                        </button>

                        <button
                            onClick={handleDelete}
                            disabled={loading}
                            className="
                                px-5
                                py-2
                                rounded-lg
                                bg-red-600
                                hover:bg-red-700
                                text-white
                            "
                        >
                            {
                                loading
                                    ? "Đang xóa..."
                                    : "Xóa"
                            }
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default DeleteOrganizationDialog;