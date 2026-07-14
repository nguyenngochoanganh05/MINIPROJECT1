import { useState } from "react";

function DeleteConfirmDialog({
    open,
    user,
    onClose,
    onConfirm
}) {

    const [loading, setLoading] = useState(false);

    if (!open || !user) return null;
    const isSuperAdmin = user.role === 'ROLE_SUPER_ADMIN';

    const handleDelete = async () => {
        if (isSuperAdmin) return;
        try {

            setLoading(true);

            await onConfirm(user.id);

            onClose();

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    return (

        <div
            className="
                fixed
                inset-0
                bg-black/50
                flex
                justify-center
                items-center
                z-50
            "
        >

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow-xl
                    w-full
                    max-w-md
                    p-6
                "
            >

                <div className="flex justify-center">

                    <div
                        className="
                            w-16
                            h-16
                            rounded-full
                            bg-red-100
                            flex
                            items-center
                            justify-center
                            text-red-600
                            text-3xl
                        "
                    >
                        🗑️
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
                    Xóa người dùng
                </h2>

                <p
                    className="
                        text-gray-500
                        text-center
                        mt-3
                    "
                >
                    Bạn có chắc chắn muốn xóa người dùng
                </p>

                <p
                    className="
                        text-center
                        font-semibold
                        mt-2
                        text-lg
                    "
                >
                    {user.fullname}
                </p>

                <p
                    className="
                        text-center
                        text-gray-400
                    "
                >
                    @{user.username}
                </p>

                {isSuperAdmin ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-5 text-sm text-yellow-700 text-center">
                        Không thể xóa tài khoản hệ thống (SUPER_ADMIN).
                    </div>
                ) : (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mt-5 text-sm text-red-600 text-center">
                        Hành động này không thể hoàn tác.
                    </div>
                )}

                <div className="flex gap-3 mt-6">
                    <button onClick={onClose} disabled={loading} className="...">Hủy</button>
                    <button
                        onClick={handleDelete}
                        // Vô hiệu hóa nút nếu là Super Admin hoặc đang loading
                        disabled={loading || isSuperAdmin} 
                        className={`flex-1 py-3 rounded-lg text-white ${
                            isSuperAdmin ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
                        }`}
                    >
                        {loading ? "Đang xóa..." : "Xóa"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteConfirmDialog;