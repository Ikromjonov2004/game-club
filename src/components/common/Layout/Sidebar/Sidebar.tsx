"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Home, Users, Calendar, Image, BarChart3, Settings, Stethoscope, Ear, Microscope, Palette, FileText, Phone, Mail, HelpCircle, LogOut, Clock, DollarSign, Shield, Database } from "lucide-react";
import { CLINIC_MODULES, ClinicType } from "@/types/clinic";

interface SidebarItem {
  title: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
}

const clinicIcons = {
  dental: Stethoscope,
  lor: Ear,
  uzi: Microscope,
  cosmetology: Palette,
};

const sidebarItems: SidebarItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: <Home className="w-4 h-4" />,
  },
  ...CLINIC_MODULES.map((module) => ({
    title: module.title,
    href: `/dashboard/${module.name}`,
    icon: React.createElement(clinicIcons[module.type], { className: "w-4 h-4" }),
  })),
  {
    title: "Bemorlar",
    href: "/dashboard/patients",
    icon: <Users className="w-4 h-4" />,
    badge: "245"
  },
  {
    title: "Qabul jadvali",
    href: "/dashboard/appointments",
    icon: <Calendar className="w-4 h-4" />,
    badge: "12"
  },
  {
    title: "To'lovlar",
    href: "/dashboard/payments",
    icon: <DollarSign className="w-4 h-4" />,
  },
  {
    title: "Xizmatlar",
    href: "/dashboard/services",
    icon: <FileText className="w-4 h-4" />,
  },
  {
    title: "Media fayllar",
    href: "/dashboard/media",
    icon: <Image className="w-4 h-4" />,
  },
  {
    title: "Hisobotlar",
    href: "/dashboard/reports",
    icon: <BarChart3 className="w-4 h-4" />,
  },
  {
    title: "Zaxira",
    href: "/dashboard/backup",
    icon: <Database className="w-4 h-4" />,
  },
  {
    title: "Yordam",
    href: "/dashboard/help",
    icon: <HelpCircle className="w-4 h-4" />,
  },
  {
    title: "Sozlamalar",
    href: "/dashboard/settings",
    icon: <Settings className="w-4 h-4" />,
  },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Stethoscope className="h-5 w-5" />
          </div>
          <span className="text-lg">MultiClinic</span>
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-2">
        <div className="space-y-1">
          {sidebarItems.map((item) => (
            <Button
              key={item.href}
              variant={pathname === item.href ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start",
                pathname === item.href && "bg-secondary"
              )}
              asChild
            >
              <Link href={item.href} onClick={() => setOpen(false)}>
                {item.icon}
                <span className="ml-2">{item.title}</span>
                {item.badge && (
                  <span className="ml-auto text-xs bg-primary text-primary-foreground rounded-full px-2 py-0.5">
                    {item.badge}
                  </span>
                )}
              </Link>
            </Button>
          ))}
        </div>
      </ScrollArea>

      {/* User Info */}
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <span className="text-sm font-medium">DR</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Doctor User</p>
            <p className="text-xs text-muted-foreground truncate">admin@clinic.uz</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={cn("hidden border-r bg-background md:block", className)}>
        <div className="h-full w-64">
          <SidebarContent />
        </div>
      </div>

      {/* Mobile Sidebar */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 md:hidden"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col" style={{ width: "280px" }}>
          <SidebarContent />
        </SheetContent>
      </Sheet>
    </>
  );
}
