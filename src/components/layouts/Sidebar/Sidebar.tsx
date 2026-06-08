import Menu from "@/components/common/Menu/Menu";
import { Building2 } from "lucide-react";



function Sidebar({ collapsed = false, className }: { collapsed?: boolean; className?: string }) {
    return (
        <div className={className}>
            <div className={collapsed ? "px-2 py-4" : "px-3 py-4"}>
                <h1 className={collapsed ? "font-bold text-2xl flex items-center justify-center gap-2 mb-4" : "font-bold text-2xl flex items-center justify-center gap-2 mb-4"}>
                    <Building2 size={32} />
                    {!collapsed && <span>DentWork Clinic</span>}
                </h1>

                <Menu showLabels={!collapsed} />
            </div>
        </div>
    );
}

export default Sidebar