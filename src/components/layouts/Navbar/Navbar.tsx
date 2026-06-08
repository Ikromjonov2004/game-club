"use client"

import NavbarTitle from "@/components/common/NavbarTitle/NavbarTitle"
import { Bell, Menu as MenuIcon, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider"

function Navbar({ onToggleSidebar }: { onToggleSidebar?: () => void }) {
    const { searchQuery, setSearchQuery, t } = useAppSettings();

    return (
               <header className="px-3 sm:px-4 py-3 sm:py-4 shadow-sm border-b flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <Button className="lg:hidden" variant="outline" size="icon" onClick={onToggleSidebar} aria-label="Toggle sidebar">
                        <MenuIcon />
                      </Button>
                      <NavbarTitle />
                    </div>

                    <div className="hidden sm:flex items-center gap-2 flex-1 max-w-xl">
                      <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                        <Input 
                          className="pl-9" 
                          placeholder={t('help_search')} 
                          aria-label="Search" 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="icon" aria-label="Notifications">
                        <Bell />
                      </Button>
                      <Button variant="outline" size="icon" aria-label="Profile">
                        <span className="h-6 w-6 rounded-full bg-muted block" />
                      </Button>
                    </div>
               </header>
    );
};

export default Navbar