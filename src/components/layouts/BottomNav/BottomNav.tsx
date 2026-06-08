"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, DoorOpen, Home, MessageSquare, Settings } from "lucide-react";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";

const tabs = [
  { href: "/dashboard", icon: Home, labelKey: "main", aria: "Home" },
  { href: "/dashboard/rooms", icon: DoorOpen, labelKey: "rooms", aria: "Leads" },
  { href: "/dashboard/sessions", icon: BarChart3, labelKey: "sessions", aria: "Tasks" },
  { href: "/dashboard/reports", icon: MessageSquare, labelKey: "reports", aria: "Messages" },
  { href: "/dashboard/settings", icon: Settings, labelKey: "settings", aria: "Settings" },
] as const;

export default function BottomNav() {
  const pathname = usePathname();
  const { t, settings } = useAppSettings();

  // Only mobile
  return (
    <nav
      className="sm:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[min(420px,calc(100%-24px))]"
      aria-label="Bottom navigation"
    >
      <div className="backdrop-blur-xl bg-background/60 border border-white/10 rounded-2xl shadow-lg px-2 py-2 safe-area-inset-bottom">
        <ul className="grid grid-cols-5 gap-1">
          {tabs
            .filter((tab) => tab.href !== "/dashboard/reports" || settings.role === "admin")
            .map((tab) => {
              const active = pathname === tab.href || pathname.startsWith(tab.href + "/");
              const Icon = tab.icon;

              return (
                <li key={tab.href}>
                  <Link
                    href={tab.href}
                    aria-label={tab.aria}
                    className="relative flex flex-col items-center justify-center py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-ring/50"
                  >
                    <span className={active ? "text-foreground" : "text-muted-foreground"}>
                      <Icon className="h-5 w-5" />
                    </span>

                    {active && (
                      <span className="absolute -bottom-0.5 h-1 w-1 rounded-full bg-primary" />
                    )}

                    <span className="sr-only">{t(tab.labelKey)}</span>
                  </Link>
                </li>
              );
            })}
        </ul>
      </div>
    </nav>
  );
}
