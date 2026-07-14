import { useEffect, useState } from "react";
import { OrganizationFileApi } from "../../api/organizationApi";

function OrgLogoCell({ logoKey }) {
    const [logoUrl, setLogoUrl] = useState(null);

    useEffect(() => {
        if (logoKey) {
            OrganizationFileApi.getLogo(logoKey)
                .then(res => setLogoUrl(res.data || res))
                .catch(() => setLogoUrl(null));
        }
    }, [logoKey]);

    return (
        <img 
            src={logoUrl || "https://placehold.co/40x40?text=Logo"} 
            alt="Logo" 
            className="w-10 h-10 rounded-full object-cover border border-gray-200"
        />
    );
}
export default OrgLogoCell;