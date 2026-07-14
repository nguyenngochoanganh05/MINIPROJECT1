function RoleBadge({ role }) {

    let color = "bg-gray-500";

    switch (role) {

        case "SUPER_ADMIN":
            color = "bg-red-600";
            break;

        case "ADMIN":
            color = "bg-blue-600";
            break;

        case "USER":
            color = "bg-green-600";
            break;

        default:
            color = "bg-gray-500";
    }

    return (

        <span
            className={`
                ${color}
                text-white
                text-xs
                px-3
                py-1
                rounded-full
                font-semibold
            `}
        >
            {role || "N/A"}
        </span>

    );

}

export default RoleBadge;