"use client";

import Navbar from "@/components/layouts/Navbar/Navbar";
import Sidebar from "@/components/layouts/Sidebar/Sidebar";
import { ReactNode, useState } from "react";
import BottomNav from "@/components/layouts/BottomNav/BottomNav";

export default function DashboardLayout({children} : {children: ReactNode}) {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return  (
    <div className="w-full h-full flex">
        <Sidebar className="hidden lg:block min-w-72 border-r-2" />
        <Sidebar collapsed className="hidden sm:block lg:hidden w-16 border-r-2" />

        {drawerOpen && (
          <div className="fixed inset-0 z-50 sm:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setDrawerOpen(false)} />
            <div className="absolute left-0 top-0 h-full w-72 bg-background border-r">
              <Sidebar className="h-full" />
            </div>
          </div>
        )}

        <div className="grow flex flex-col min-w-0">
            <Navbar onToggleSidebar={() => setDrawerOpen((v) => !v)} />
            <main className="grow overflow-y-auto py-4 px-4 pb-24 sm:pb-4">
                {children}
            </main>
            <BottomNav />
        </div>
    </div>
    )
}