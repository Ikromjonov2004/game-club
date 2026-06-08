"use client"

import { Button } from "@/components/ui/button";
import { Calendar, Users, Clock, FileText, Settings, LucideIcon } from "lucide-react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

interface MenuItem {
    text: string;
    href: string;
    icon: LucideIcon;
    adminOnly?: boolean;
}

const menu: MenuItem[] = [
    {
        text: "main",
        href: "/dashboard",
        icon: Calendar,
    },
    {
        text: "rooms",
        href: "/dashboard/rooms",
        icon: Users,
    },
    {
        text: "sessions",
        href: "/dashboard/sessions",
        icon: Clock,
    },
    {
        text: "reports",
        href: "/dashboard/reports",
        icon: FileText,
        adminOnly: true,
    },
    {
        text: "settings",
        href: "/dashboard/settings",
        icon: Settings,
    },
];

function Menu({ showLabels = true }: { showLabels?: boolean }) {

    const pathname = usePathname();
    const { t, settings } = useAppSettings();

  return (
     <nav>
                <ul className="flex flex-col gap-2">
                    {menu.filter((m) => !m.adminOnly || settings.role === "admin").map(menuItem => {
                        let Icon = menuItem.icon;
                        return (
                            <li key={menuItem.href}>
                               <Link href={menuItem.href}>
                                 <Button className={showLabels ? "w-full justify-start" : "w-full justify-center px-0"} variant={pathname === menuItem.href ? "default" : "outline"}>
                                    <Icon />
                                    {showLabels && <span>{t(menuItem.text)}</span>}
                                 </Button>
                               </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
  )
}

export default Menu