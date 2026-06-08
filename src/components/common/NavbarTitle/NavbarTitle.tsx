"use client"

import { usePathname } from "next/navigation";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

function NavbarTitle() {
    const pathname = usePathname();
    const { t } = useAppSettings();
    let titleKey: string;
    
    if (pathname.startsWith("/dashboard/rooms")) titleKey = "rooms";
    else if (pathname.startsWith("/dashboard/settings")) titleKey = "settings";
    else if (pathname.startsWith("/dashboard/sessions")) titleKey = "sessions";
    else if (pathname.startsWith("/dashboard/reports")) titleKey = "reports";
    else titleKey = "main";

    return (

            <h2 className="text-2xl font-bold">{t(titleKey)}</h2>         
    )
}

export default NavbarTitle