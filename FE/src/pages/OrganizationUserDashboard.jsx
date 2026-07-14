import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { OrganizationUserApi, OrganizationApi } from "../api/organizationApi";
import Pagination from "../component/common/Pagination";

function OrganizationUserDashboard() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [organization, setOrganization] = useState(null);

    const [users, setUsers] = useState([]);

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

    const loadUsers = async () => {

        try {

            setLoading(true);

            const orgRes = await OrganizationApi.findById(id);

            setOrganization(orgRes.data);

            const response =
                await OrganizationUserApi.getOrgUsers(
                    id,
                    searchKeyword,
                    page,
                    10
                );

            setUsers(response.items || []);

            setPaging({

                page: response.page,

                size: response.size,

                totalPages: response.totalPages,

                totalElements: response.totalElements,

            });

        } catch (err) {

            console.error(err);

            alert("Không thể tải danh sách người dùng.");

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadUsers();

    }, [page, searchKeyword]);

    const handleSearch = () => {

        setPage(1);

        setSearchKeyword(search);

    };

    const handleDelete = async (userId) => {

        if (!window.confirm("Xóa người dùng khỏi tổ chức?"))

            return;

        try {

            await OrganizationUserApi.deleteUser(userId);

            loadUsers();

        } catch (err) {

            console.error(err);

            alert("Không thể xóa.");

        }

    };

    return (

        <div className="min-h-screen bg-gray-100">

            <div className="max-w-7xl mx-auto py-8 px-6">

                <div className="flex justify-between mb-8">

                    <div>

                        <h1 className="text-2xl font-bold text-gray-900">

                            Người dùng của tổ chức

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

                <div className="bg-white rounded-xl p-5 shadow mb-6">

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

                            placeholder="Tìm kiếm người dùng"

                            className="flex-1 border rounded-lg px-4 py-3"

                        />

                        <button

                            onClick={handleSearch}

                            className="bg-blue-600 text-white px-6 rounded-lg"

                        >

                            Tìm

                        </button>

                    </div>

                </div>

                <div className="bg-white rounded-xl shadow overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-gray-100">

                            <tr>

                                <th className="p-4">ID</th>

                                <th className="p-4">Username</th>

                                <th className="p-4">Họ tên</th>

                                <th className="p-4">Email</th>

                                <th className="p-4">Vai trò</th>

                                <th className="p-4">Thao tác</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                loading ?

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="text-center p-8"
                                        >

                                            Đang tải...

                                        </td>

                                    </tr>

                                    :

                                    users.length === 0 ?

                                        <tr>

                                            <td
                                                colSpan="6"
                                                className="text-center p-8"
                                            >

                                                Không có dữ liệu.

                                            </td>

                                        </tr>

                                        :

                                        users.map(user => (

                                            <tr
                                                key={user.id}
                                                className="border-t hover:bg-gray-50"
                                            >

                                                <td className="p-4">

                                                    {user.id}

                                                </td>

                                                <td className="p-4">

                                                    {user.username}

                                                </td>

                                                <td className="p-4">

                                                    {user.fullname}

                                                </td>

                                                <td className="p-4">

                                                    {user.email}

                                                </td>

                                                <td className="p-4">

                                                    {user.roleName}

                                                </td>

                                                <td className="p-4">

                                                    <button

                                                        onClick={() =>
                                                            handleDelete(user.id)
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

                <div className="mt-6 flex justify-between items-center">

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

export default OrganizationUserDashboard;