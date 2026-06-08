'use client'

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogTrigger,
} from "@/components/ui/dialog"

import RoomsModalForm from "../RoomsModalForm/RoomsModalForm"
import { Plus } from "lucide-react";
import { useState } from "react";
import { useAppSettings } from "@/components/common/AppSettingsProvider/AppSettingsProvider";



export function RoomsModal() {
    const [showModal, setShowModal] = useState(false);
    const { t } = useAppSettings();
    
  return (
    <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogTrigger className="ml-auto" asChild>
          <Button> 
            <Plus/>
            <span>{t("add_room")}</span>
          </Button>
        </DialogTrigger>
        {showModal && <RoomsModalForm setShowModal={setShowModal}/>}
    </Dialog>
  )
}
